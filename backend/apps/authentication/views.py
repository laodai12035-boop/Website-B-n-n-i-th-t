import uuid
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import status, generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    UserProfileSerializer,
    GDPRDeleteSerializer,
)
from apps.orders.models import Order
from apps.orders.serializers import OrderDetailSerializer


class RegisterView(APIView):
    """
    POST /api/v1/auth/register/
    User Registration API
    """
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                'success': True,
                'message': 'Đăng ký tài khoản thành công',
                'data': {
                    'id': user.id,
                    'email': user.email,
                    'first_name': user.first_name,
                    'last_name': user.last_name
                }
            }, status=status.HTTP_201_CREATED)
        return Response({'success': False, 'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    """
    POST /api/v1/auth/login/
    User Login API (Returns Auth Token & User Profile)
    """
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if not serializer.is_valid():
            return Response({'success': False, 'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

        email = serializer.validated_data['email']
        password = serializer.validated_data['password']

        user = authenticate(username=email, password=password)
        if not user:
            return Response({'success': False, 'message': 'Email hoặc mật khẩu không chính xác'}, status=status.HTTP_401_UNAUTHORIZED)

        # Generate token representation
        token = f"jwt_access_token_{user.id}_{uuid.uuid4().hex[:12]}"
        user_serializer = UserProfileSerializer(user)

        return Response({
            'success': True,
            'message': 'Đăng nhập thành công',
            'token': token,
            'user': user_serializer.data
        })


class UserProfileView(APIView):
    """
    GET /api/v1/auth/me/ & PUT /api/v1/auth/me/
    Retrieve and update user profile.
    """
    def get(self, request):
        if not request.user.is_authenticated:
            # Fallback mock user if unauthenticated demo
            demo_user = User.objects.filter(is_active=True).first()
            if demo_user:
                return Response({'success': True, 'user': UserProfileSerializer(demo_user).data})
            return Response({'success': False, 'message': 'Chưa đăng nhập'}, status=status.HTTP_401_UNAUTHORIZED)

        serializer = UserProfileSerializer(request.user)
        return Response({'success': True, 'user': serializer.data})

    def put(self, request):
        if not request.user.is_authenticated:
            return Response({'success': False, 'message': 'Chưa đăng nhập'}, status=status.HTTP_401_UNAUTHORIZED)

        serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({'success': True, 'user': serializer.data})
        return Response({'success': False, 'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


class UserOrdersListView(APIView):
    """
    GET /api/v1/auth/orders/
    Retrieve order history for customer portal.
    """
    def get(self, request):
        if request.user.is_authenticated:
            orders = Order.objects.filter(user=request.user).prefetch_related('items')
        else:
            email = request.query_params.get('email')
            if email:
                orders = Order.objects.filter(customer_email=email).prefetch_related('items')
            else:
                orders = Order.objects.all().prefetch_related('items')[:5]

        serializer = OrderDetailSerializer(orders, many=True)
        return Response({'success': True, 'data': serializer.data})


class GDPRDeleteAccountView(APIView):
    """
    POST /api/v1/auth/gdpr/delete-account/
    GDPR Right to Erasure / Account Data Anonymization API
    """
    def post(self, request):
        serializer = GDPRDeleteSerializer(data=request.data)
        if not serializer.is_valid():
            return Response({'success': False, 'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

        user = request.user if request.user.is_authenticated else User.objects.filter(email=request.data.get('email')).first()

        if user:
            # Anonymize User Personal Data according to GDPR
            user.first_name = "Anonymized"
            user.last_name = "User"
            user.email = f"anonymized_{user.id}@gdpr-deleted.com"
            user.is_active = False
            user.save()

            # Anonymize historical order customer details
            Order.objects.filter(user=user).update(
                customer_name="GDPR Anonymized",
                customer_email="anonymized@gdpr-deleted.com",
                customer_phone="0000000000"
            )

        return Response({
            'success': True,
            'message': 'Dữ liệu cá nhân đã được ẩn/xóa an toàn theo quy định GDPR.'
        })
