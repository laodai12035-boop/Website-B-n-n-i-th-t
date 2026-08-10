#!/usr/bin/env python
import os
import sys
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
try:
    import pymysql
    pymysql.install_as_MySQLdb()
except ImportError:
    pass

django.setup()

from django.contrib.auth.models import User

def create_or_reset_admin():
    username = 'admin'
    email = 'admin@furniture.com'
    password = 'Admin123456!'

    user, created = User.objects.get_or_create(username=username, defaults={'email': email, 'is_staff': True, 'is_superuser': True})
    user.email = email
    user.is_staff = True
    user.is_superuser = True
    user.set_password(password)
    user.save()

    print("==================================================")
    print("  DJANGO ADMIN SUPERUSER ACCOUNT READY")
    print("==================================================")
    print(f"  Admin URL:  http://localhost:8000/admin/")
    print(f"  Username:   {username}")
    print(f"  Email:      {email}")
    print(f"  Password:   {password}")
    print("==================================================")

if __name__ == '__main__':
    create_or_reset_admin()
