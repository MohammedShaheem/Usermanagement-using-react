from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer,LoginSerializer,UserProfileSerializer,AdminUserSerializer,AdminBlockSerializer
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from rest_framework.permissions import IsAuthenticated,AllowAny
from .permissions import IsAdminUSer
from django.db.models import Q


User = get_user_model()


class RegisterView(APIView):
    permission_classes = [AllowAny]
    def post(self,request):
        
        print('entering to register view')
        print(request.data)
        serializer = RegisterSerializer(data=request.data)
        print('Request data:', request.data)
        if serializer.is_valid():
            print('enterint to sreializer')
            user = serializer.save()
            print(user)
            return Response({"message":"User created successfully"},status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    def post(self,request):
        serializer = LoginSerializer(data=request.data)
        #passing the data into serializer 
        
        if serializer.is_valid():
            user = serializer.validated_data['user']
            #the validated data is a property of DRFserializer (contains validated data)
            # get the authenticated user
            refresh = RefreshToken.for_user(user)
            #generating refresh token
            return Response({
                'message':'Login successful',
                'refresh':str(refresh),
                'access':str(refresh.access_token),
            },status=status.HTTP_200_OK)
        
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
        
class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self,request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    def put(self,request):
        serializer = UserProfileSerializer(instance=request.user,data=request.data,partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_200_OK)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    


class AdminUserListView(APIView):
    permission_classes = [IsAuthenticated,IsAdminUSer]
    
    def get(self,request):
        query = request.query_params.get('search',None)
        users = User.objects.all()
        
        if query:
            users = users.filter(
                Q(username__icontains=query) | Q(email__icontains=query)
            )
        
        serializer = AdminUserSerializer(users, many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)
    
class AdminBlockUserView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUSer]
    
    def put(self,request,user_id):
        try:
            user=User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({'error':'User not found'},status=status.HTTP_404_NOT_FOUND)
        
        if user.is_superuser:
            return Response({'error':'Cannot block/unblock a superuser'},status=status.HTTP_403_FORBIDDEN)
        
        serializer = AdminBlockSerializer(instance=user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': f"User {'blocked' if not user.is_active else 'unblocked'} successfully",
                'data':serializer.data
            },status=status.HTTP_200_OK)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)