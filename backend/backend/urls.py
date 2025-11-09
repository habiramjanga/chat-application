
from django.contrib import admin
from django.urls import include, path
from accounts.views import login, register
from chat.views import get_user_list

urlpatterns = [
    path('admin/', admin.site.urls),
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('api/users/', get_user_list, name='users'),
    path("api/chat/", include("chat.urls")),
]
