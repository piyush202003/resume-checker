from rest_framework import serializers
from django.contrib.auth import get_user_model
User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True, min_length=8)
    email  = serializers.EmailField()

    class Meta:
        model= User
        fields=[ 'id', 'username', 'email', 'password', ]
        read_only_fields= ['id']

    def validate_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value

    def create( self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
        )
        return user

class UserProfileSerializer(serializers.ModelSerializer):
    email  = serializers.EmailField()
    class Meta:
        model = User
        fields = [ 'id', 'username', 'email', 'first_name', 'last_name','updated_at', 'created_at', ]
        read_only_fields = [ 'id', 'username', ]

    def validated_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value