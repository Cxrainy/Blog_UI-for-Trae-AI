#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
API测试脚本
用于测试Flask后端API的基本功能
"""

import requests
import json

# API基础URL
BASE_URL = 'http://localhost:5000/api'

def test_health_check():
    """测试健康检查接口"""
    print("\n=== 测试健康检查接口 ===")
    try:
        response = requests.get(f'{BASE_URL}/health')
        print(f"状态码: {response.status_code}")
        print(f"响应: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"错误: {e}")
        return False

def test_projects_api():
    """测试项目API"""
    print("\n=== 测试项目API ===")
    try:
        # 获取项目列表
        response = requests.get(f'{BASE_URL}/projects')
        print(f"获取项目列表 - 状态码: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"项目数量: {len(data.get('projects', []))}")
            print(f"分页信息: {data.get('pagination', {})}")
            
            # 获取第一个项目的详情
            if data.get('projects'):
                project_id = data['projects'][0]['id']
                detail_response = requests.get(f'{BASE_URL}/projects/{project_id}')
                print(f"获取项目详情 - 状态码: {detail_response.status_code}")
                if detail_response.status_code == 200:
                    project = detail_response.json()
                    print(f"项目名称: {project.get('name')}")
                    print(f"项目描述: {project.get('description')}")
        return response.status_code == 200
    except Exception as e:
        print(f"错误: {e}")
        return False

def test_blog_api():
    """测试博客API"""
    print("\n=== 测试博客API ===")
    try:
        # 获取博客文章列表
        response = requests.get(f'{BASE_URL}/blog')
        print(f"获取博客列表 - 状态码: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"文章数量: {len(data.get('posts', []))}")
            print(f"分页信息: {data.get('pagination', {})}")
            
            # 获取第一篇文章的详情
            if data.get('posts'):
                post_slug = data['posts'][0]['slug']
                detail_response = requests.get(f'{BASE_URL}/blog/{post_slug}')
                print(f"获取文章详情 - 状态码: {detail_response.status_code}")
                if detail_response.status_code == 200:
                    post = detail_response.json()
                    print(f"文章标题: {post.get('title')}")
                    print(f"文章分类: {post.get('category')}")
                    print(f"浏览量: {post.get('views')}")
        return response.status_code == 200
    except Exception as e:
        print(f"错误: {e}")
        return False

def test_stats_api():
    """测试统计API"""
    print("\n=== 测试统计API ===")
    try:
        response = requests.get(f'{BASE_URL}/stats')
        print(f"状态码: {response.status_code}")
        if response.status_code == 200:
            stats = response.json()
            print(f"总项目数: {stats.get('total_projects')}")
            print(f"精选项目数: {stats.get('featured_projects')}")
            print(f"总文章数: {stats.get('total_posts')}")
            print(f"总浏览量: {stats.get('total_views')}")
            print(f"总星标数: {stats.get('total_stars')}")
        return response.status_code == 200
    except Exception as e:
        print(f"错误: {e}")
        return False

def test_auth_api():
    """测试认证API"""
    print("\n=== 测试认证API ===")
    try:
        # 测试登录
        login_data = {
            'username': 'admin',
            'password': 'admin123'
        }
        response = requests.post(f'{BASE_URL}/auth/login', json=login_data)
        print(f"登录测试 - 状态码: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"登录成功: {data.get('message')}")
            print(f"用户名: {data.get('user', {}).get('username')}")
            token = data.get('access_token')
            if token:
                print("JWT令牌获取成功")
                return True
        return False
    except Exception as e:
        print(f"错误: {e}")
        return False

def main():
    """主测试函数"""
    print("开始API测试...")
    print("=" * 50)
    
    tests = [
        ('健康检查', test_health_check),
        ('项目API', test_projects_api),
        ('博客API', test_blog_api),
        ('统计API', test_stats_api),
        ('认证API', test_auth_api),
    ]
    
    results = []
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"\n{test_name} 测试失败: {e}")
            results.append((test_name, False))
    
    print("\n" + "=" * 50)
    print("测试结果汇总:")
    print("=" * 50)
    
    passed = 0
    for test_name, result in results:
        status = "✅ 通过" if result else "❌ 失败"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\n总计: {passed}/{len(results)} 个测试通过")
    
    if passed == len(results):
        print("\n🎉 所有API测试通过！后端服务运行正常。")
    else:
        print("\n⚠️  部分测试失败，请检查后端服务状态。")

if __name__ == '__main__':
    main()