from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser
#for displaying the image field in the admin
class CustomUserAdmin(UserAdmin):
    model = CustomUser

    list_display = ('username', 'email', 'first_name', 'last_name', 'is_staff', 'profile_image')
    

admin.site.register(CustomUser, CustomUserAdmin)
