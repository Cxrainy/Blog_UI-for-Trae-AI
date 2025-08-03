from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from datetime import datetime, timedelta
import os
import uuid
from functools import wraps

# 创建Flask应用
app = Flask(__name__)

# 配置
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///blog.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'jwt-secret-string'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# 初始化扩展
db = SQLAlchemy(app)
cors = CORS(app)
jwt = JWTManager(app)

# 确保上传目录存在
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs(os.path.join(app.config['UPLOAD_FOLDER'], 'images'), exist_ok=True)
os.makedirs(os.path.join(app.config['UPLOAD_FOLDER'], 'documents'), exist_ok=True)

# 允许的文件扩展名
ALLOWED_EXTENSIONS = {'txt', 'pdf', 'png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# 数据模型
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    avatar_url = db.Column(db.String(255))
    bio = db.Column(db.Text)
    github_url = db.Column(db.String(255))
    website_url = db.Column(db.String(255))
    location = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'avatar_url': self.avatar_url,
            'bio': self.bio,
            'github_url': self.github_url,
            'website_url': self.website_url,
            'location': self.location,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class Project(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    long_description = db.Column(db.Text)
    repository_url = db.Column(db.String(255))
    demo_url = db.Column(db.String(255))
    image_url = db.Column(db.String(255))
    language = db.Column(db.String(50), nullable=False)
    framework = db.Column(db.String(50))
    tags = db.Column(db.Text)  # JSON string
    stars = db.Column(db.Integer, default=0)
    forks = db.Column(db.Integer, default=0)
    status = db.Column(db.String(20), default='active')  # active, completed, archived
    featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        import json
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'long_description': self.long_description,
            'repository_url': self.repository_url,
            'demo_url': self.demo_url,
            'image_url': self.image_url,
            'language': self.language,
            'framework': self.framework,
            'tags': json.loads(self.tags) if self.tags else [],
            'stars': self.stars,
            'forks': self.forks,
            'status': self.status,
            'featured': self.featured,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class BlogPost(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    content = db.Column(db.Text, nullable=False)
    excerpt = db.Column(db.Text)
    cover_image = db.Column(db.String(255))
    category = db.Column(db.String(50))
    tags = db.Column(db.Text)  # JSON string
    status = db.Column(db.String(20), default='draft')  # draft, published, archived
    views = db.Column(db.Integer, default=0)
    featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    published_at = db.Column(db.DateTime)
    
    def to_dict(self):
        import json
        return {
            'id': self.id,
            'title': self.title,
            'slug': self.slug,
            'content': self.content,
            'excerpt': self.excerpt,
            'cover_image': self.cover_image,
            'category': self.category,
            'tags': json.loads(self.tags) if self.tags else [],
            'status': self.status,
            'views': self.views,
            'featured': self.featured,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'published_at': self.published_at.isoformat() if self.published_at else None
        }

# 健康检查
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()})

# 认证路由
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': '缺少必要字段'}), 400
    
    # 检查用户是否已存在
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': '用户名已存在'}), 400
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': '邮箱已存在'}), 400
    
    # 创建新用户
    user = User(
        username=data['username'],
        email=data['email']
    )
    user.set_password(data['password'])
    
    db.session.add(user)
    db.session.commit()
    
    # 创建访问令牌
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': '注册成功',
        'access_token': access_token,
        'user': user.to_dict()
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({'error': '缺少用户名或密码'}), 400
    
    user = User.query.filter_by(username=data['username']).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({'error': '用户名或密码错误'}), 401
    
    if not user.is_active:
        return jsonify({'error': '账户已被禁用'}), 401
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': '登录成功',
        'access_token': access_token,
        'user': user.to_dict()
    })

# 项目API路由
@app.route('/api/projects', methods=['GET'])
def get_projects():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    featured = request.args.get('featured', type=bool)
    language = request.args.get('language')
    status = request.args.get('status')
    sort = request.args.get('sort', 'updated')
    
    query = Project.query
    
    # 应用过滤器
    if featured is not None:
        query = query.filter(Project.featured == featured)
    if language:
        query = query.filter(Project.language == language)
    if status:
        query = query.filter(Project.status == status)
    
    # 应用排序
    if sort == 'created':
        query = query.order_by(Project.created_at.desc())
    elif sort == 'stars':
        query = query.order_by(Project.stars.desc())
    elif sort == 'name':
        query = query.order_by(Project.name.asc())
    else:  # default: updated
        query = query.order_by(Project.updated_at.desc())
    
    # 分页
    pagination = query.paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'projects': [project.to_dict() for project in pagination.items],
        'pagination': {
            'page': pagination.page,
            'pages': pagination.pages,
            'per_page': pagination.per_page,
            'total': pagination.total
        }
    })

@app.route('/api/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    project = Project.query.get_or_404(project_id)
    return jsonify(project.to_dict())

@app.route('/api/projects', methods=['POST'])
@jwt_required()
def create_project():
    data = request.get_json()
    
    if not data or not data.get('name') or not data.get('description'):
        return jsonify({'error': '缺少必要字段'}), 400
    
    import json
    project = Project(
        name=data['name'],
        description=data['description'],
        long_description=data.get('long_description'),
        repository_url=data.get('repository_url'),
        demo_url=data.get('demo_url'),
        image_url=data.get('image_url'),
        language=data.get('language', ''),
        framework=data.get('framework'),
        tags=json.dumps(data.get('tags', [])),
        stars=data.get('stars', 0),
        forks=data.get('forks', 0),
        status=data.get('status', 'active'),
        featured=data.get('featured', False)
    )
    
    db.session.add(project)
    db.session.commit()
    
    return jsonify({
        'message': '项目创建成功',
        'project': project.to_dict()
    }), 201

@app.route('/api/projects/<int:project_id>', methods=['PUT'])
@jwt_required()
def update_project(project_id):
    project = Project.query.get_or_404(project_id)
    data = request.get_json()
    
    if not data:
        return jsonify({'error': '无效的数据'}), 400
    
    import json
    # 更新字段
    if 'name' in data:
        project.name = data['name']
    if 'description' in data:
        project.description = data['description']
    if 'long_description' in data:
        project.long_description = data['long_description']
    if 'repository_url' in data:
        project.repository_url = data['repository_url']
    if 'demo_url' in data:
        project.demo_url = data['demo_url']
    if 'image_url' in data:
        project.image_url = data['image_url']
    if 'language' in data:
        project.language = data['language']
    if 'framework' in data:
        project.framework = data['framework']
    if 'tags' in data:
        project.tags = json.dumps(data['tags'])
    if 'stars' in data:
        project.stars = data['stars']
    if 'forks' in data:
        project.forks = data['forks']
    if 'status' in data:
        project.status = data['status']
    if 'featured' in data:
        project.featured = data['featured']
    
    project.updated_at = datetime.utcnow()
    db.session.commit()
    
    return jsonify({
        'message': '项目更新成功',
        'project': project.to_dict()
    })

@app.route('/api/projects/<int:project_id>', methods=['DELETE'])
@jwt_required()
def delete_project(project_id):
    project = Project.query.get_or_404(project_id)
    db.session.delete(project)
    db.session.commit()
    
    return jsonify({'message': '项目删除成功'})

# 博客API路由
@app.route('/api/blog', methods=['GET'])
def get_blog_posts():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    category = request.args.get('category')
    featured = request.args.get('featured', type=bool)
    status = request.args.get('status', 'published')
    
    query = BlogPost.query
    
    # 应用过滤器
    if category:
        query = query.filter(BlogPost.category == category)
    if featured is not None:
        query = query.filter(BlogPost.featured == featured)
    if status:
        query = query.filter(BlogPost.status == status)
    
    # 按发布时间排序
    query = query.order_by(BlogPost.published_at.desc().nullslast(), BlogPost.created_at.desc())
    
    # 分页
    pagination = query.paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'posts': [post.to_dict() for post in pagination.items],
        'pagination': {
            'page': pagination.page,
            'pages': pagination.pages,
            'per_page': pagination.per_page,
            'total': pagination.total
        }
    })

@app.route('/api/blog/<slug>', methods=['GET'])
def get_blog_post(slug):
    post = BlogPost.query.filter_by(slug=slug).first_or_404()
    
    # 增加浏览量
    post.views += 1
    db.session.commit()
    
    return jsonify(post.to_dict())

@app.route('/api/blog', methods=['POST'])
@jwt_required()
def create_blog_post():
    data = request.get_json()
    
    if not data or not data.get('title') or not data.get('content'):
        return jsonify({'error': '缺少必要字段'}), 400
    
    # 生成slug
    import re
    slug = re.sub(r'[^\w\s-]', '', data['title']).strip().lower()
    slug = re.sub(r'[-\s]+', '-', slug)
    
    # 确保slug唯一
    original_slug = slug
    counter = 1
    while BlogPost.query.filter_by(slug=slug).first():
        slug = f"{original_slug}-{counter}"
        counter += 1
    
    import json
    post = BlogPost(
        title=data['title'],
        slug=slug,
        content=data['content'],
        excerpt=data.get('excerpt'),
        cover_image=data.get('cover_image'),
        category=data.get('category'),
        tags=json.dumps(data.get('tags', [])),
        status=data.get('status', 'draft'),
        featured=data.get('featured', False)
    )
    
    if data.get('status') == 'published':
        post.published_at = datetime.utcnow()
    
    db.session.add(post)
    db.session.commit()
    
    return jsonify({
        'message': '博客文章创建成功',
        'post': post.to_dict()
    }), 201

@app.route('/api/blog/<int:post_id>', methods=['PUT'])
@jwt_required()
def update_blog_post(post_id):
    post = BlogPost.query.get_or_404(post_id)
    data = request.get_json()
    
    if not data:
        return jsonify({'error': '无效的数据'}), 400
    
    import json
    # 更新字段
    if 'title' in data:
        post.title = data['title']
    if 'content' in data:
        post.content = data['content']
    if 'excerpt' in data:
        post.excerpt = data['excerpt']
    if 'cover_image' in data:
        post.cover_image = data['cover_image']
    if 'category' in data:
        post.category = data['category']
    if 'tags' in data:
        post.tags = json.dumps(data['tags'])
    if 'status' in data:
        old_status = post.status
        post.status = data['status']
        # 如果从非发布状态改为发布状态，设置发布时间
        if old_status != 'published' and data['status'] == 'published':
            post.published_at = datetime.utcnow()
    if 'featured' in data:
        post.featured = data['featured']
    
    post.updated_at = datetime.utcnow()
    db.session.commit()
    
    return jsonify({
        'message': '博客文章更新成功',
        'post': post.to_dict()
    })

@app.route('/api/blog/<int:post_id>', methods=['DELETE'])
@jwt_required()
def delete_blog_post(post_id):
    post = BlogPost.query.get_or_404(post_id)
    db.session.delete(post)
    db.session.commit()
    
    return jsonify({'message': '博客文章删除成功'})

# 统计API
@app.route('/api/stats', methods=['GET'])
def get_stats():
    total_projects = Project.query.count()
    featured_projects = Project.query.filter_by(featured=True).count()
    total_posts = BlogPost.query.filter_by(status='published').count()
    total_views = db.session.query(db.func.sum(BlogPost.views)).scalar() or 0
    total_stars = db.session.query(db.func.sum(Project.stars)).scalar() or 0
    
    return jsonify({
        'total_projects': total_projects,
        'featured_projects': featured_projects,
        'total_posts': total_posts,
        'total_views': total_views,
        'total_stars': total_stars
    })

# 文件上传API
@app.route('/api/upload', methods=['POST'])
@jwt_required()
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': '没有文件'}), 400
    
    file = request.files['file']
    file_type = request.form.get('type', 'images')
    
    if file.filename == '':
        return jsonify({'error': '没有选择文件'}), 400
    
    if file and allowed_file(file.filename):
        # 生成唯一文件名
        filename = secure_filename(file.filename)
        name, ext = os.path.splitext(filename)
        unique_filename = f"{name}_{uuid.uuid4().hex[:8]}{ext}"
        
        # 保存文件
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], file_type, unique_filename)
        file.save(file_path)
        
        # 返回文件URL
        file_url = f"/uploads/{file_type}/{unique_filename}"
        
        return jsonify({
            'message': '文件上传成功',
            'file_url': file_url,
            'filename': unique_filename
        })
    
    return jsonify({'error': '不支持的文件类型'}), 400

# 静态文件服务
@app.route('/uploads/<path:filename>')
def uploaded_file(filename):
    from flask import send_from_directory
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        
        # 创建默认管理员用户
        admin = User.query.filter_by(username='admin').first()
        if not admin:
            admin = User(
                username='admin',
                email='admin@example.com',
                bio='系统管理员',
                location='中国'
            )
            admin.set_password('admin123')
            db.session.add(admin)
            db.session.commit()
            print('默认管理员账户已创建: admin/admin123')
        
        # 创建示例项目数据
        if Project.query.count() == 0:
            import json
            sample_projects = [
                {
                    'name': 'Personal Blog System',
                    'description': '基于React和Flask的现代化个人博客系统，支持Markdown编辑和代码高亮',
                    'long_description': '这是一个功能完整的现代化个人博客系统，专为开发者和技术爱好者设计。',
                    'repository_url': 'https://github.com/example/blog-system',
                    'demo_url': 'https://blog-demo.example.com',
                    'language': 'TypeScript',
                    'framework': 'React',
                    'tags': json.dumps(['React', 'Flask', 'TypeScript', 'Tailwind CSS']),
                    'stars': 24,
                    'forks': 8,
                    'status': 'active',
                    'featured': True
                },
                {
                    'name': 'E-commerce Dashboard',
                    'description': '电商后台管理系统，包含订单管理、商品管理、数据统计等功能',
                    'language': 'Vue.js',
                    'framework': 'Vue 3',
                    'tags': json.dumps(['Vue.js', 'Element Plus', 'Charts']),
                    'stars': 18,
                    'forks': 5,
                    'status': 'completed',
                    'featured': False
                },
                {
                    'name': 'API Gateway',
                    'description': '微服务API网关，支持路由、认证、限流等功能',
                    'language': 'Python',
                    'framework': 'FastAPI',
                    'tags': json.dumps(['Python', 'FastAPI', 'Microservices']),
                    'stars': 32,
                    'forks': 12,
                    'status': 'active',
                    'featured': True
                }
            ]
            
            for project_data in sample_projects:
                project = Project(**project_data)
                db.session.add(project)
            
            db.session.commit()
            print('示例项目数据已创建')
        
        # 创建示例博客数据
        if BlogPost.query.count() == 0:
            import json
            sample_posts = [
                {
                    'title': '构建现代化的React应用：最佳实践指南',
                    'slug': 'building-modern-react-apps',
                    'content': '# 构建现代化的React应用\n\n本文将探讨如何使用最新的React特性和工具链构建高性能、可维护的现代Web应用程序。',
                    'excerpt': '探讨如何使用最新的React特性和工具链构建高性能、可维护的现代Web应用程序。',
                    'category': '前端开发',
                    'tags': json.dumps(['React', 'TypeScript', 'Performance']),
                    'status': 'published',
                    'views': 1234,
                    'featured': True,
                    'published_at': datetime.utcnow()
                },
                {
                    'title': 'Python Web开发：从Flask到FastAPI',
                    'slug': 'python-web-development',
                    'content': '# Python Web开发\n\n比较Flask和FastAPI框架的特点，以及如何选择适合项目需求的Python Web框架。',
                    'excerpt': '比较Flask和FastAPI框架的特点，以及如何选择适合项目需求的Python Web框架。',
                    'category': '后端开发',
                    'tags': json.dumps(['Python', 'Flask', 'FastAPI']),
                    'status': 'published',
                    'views': 856,
                    'featured': False,
                    'published_at': datetime.utcnow()
                }
            ]
            
            for post_data in sample_posts:
                post = BlogPost(**post_data)
                db.session.add(post)
            
            db.session.commit()
            print('示例博客数据已创建')
    
    app.run(debug=True, host='0.0.0.0', port=5000)