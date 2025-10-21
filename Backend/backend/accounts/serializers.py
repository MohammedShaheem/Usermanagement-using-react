# registering serialiser for converting python to json, json to python
from django.contrib.auth import authenticate
from django.core.validators import validate_email
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers
from .models import CustomUser
from django.contrib.auth import get_user_model
# getting the current user model now it is CustomUser
User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ('username', 'email', 'password')
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def validate_username(self, value):
        # Check minimum length
        if len(value) < 3:
            raise serializers.ValidationError("Username must be at least 3 characters long.")
        # Check for alphanumeric usernames only
        if not value.isalnum():
            raise serializers.ValidationError("Username must be alphanumeric.")
        return value

    def validate_email(self, value):
        # Validate email format
        try:
            validate_email(value)
        except DjangoValidationError:
            raise serializers.ValidationError("Enter a valid email address.")
        
        # Ensure email is unique
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already in use.")
        return value

    def validate_password(self, value):
        # Check minimum length
        if len(value) < 6:
            raise serializers.ValidationError("Password must be at least 6 characters long.")
        return value

    def create(self, validated_data):
        print('entering to create')
        print(validated_data)
        user = CustomUser.objects.create_user(**validated_data)
        return user

#serializers.Serializer (not ModelSerializer), not serializing a model just login credentials
class LoginSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150,required=True)
    password = serializers.CharField(max_length=100,required=True,write_only=True)
    #to accept username and password(ensure not included in the response)
    
    def validate(self,data):
        username = data.get('username')
        password = data.get('password')
        
        if username and password:
            user = authenticate(username=username, password=password)
            #using djangos authenticate function to verify the credentials
            if user is None:
                raise serializers.ValidationError('Invalid username or password')
            data['user'] = user
        else:
            raise serializers.ValidationError("Both username and password are require")
        return data

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('username','email','profile_image','is_staff','is_superuser')
        read_only_field = ('is_staff','is_superuser')
        
    def update(self,instance,validated_data):
        instance.username = validated_data.get('username',instance.username)
        instance.email = validated_data.get('email',instance.email)
        instance.profile_image = validated_data.get('profile_image',instance.profile_image)
        instance.save()
        return instance
    

class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields =('id','username','email','profile_image','is_active','is_staff','is_superuser')
        read_only_fields = ('id','username','email','profile_image','is_staff','is_superuser')
        
class AdminBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields = ('id','is_active')
        read_only_fields = ('id',)