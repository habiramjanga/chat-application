from django import views
from rest_framework.routers import DefaultRouter
from .views import UserViewSet
from django.urls import include, path
from . import views

router = DefaultRouter()
router.register(r"users", UserViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("open-chat/", views.open_chat, name="open_chat"),
    path("get-friends/", views.get_friends, name="get_friends"),
]
