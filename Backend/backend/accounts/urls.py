from django.urls import path
from .views import RegisterView, LoginView,UserProfileView,AdminUserListView,AdminBlockUserView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/',UserProfileView.as_view(),name='profile'),
    path('admin/users/',AdminUserListView.as_view(),name='admin_user_list'),
    path('admin/users/<int:user_id>/block',AdminBlockUserView.as_view(),name='admin_block_user')
]