from django.contrib import admin
from django.urls import path, include
from .views import CommentView, ApiView

urlpatterns = [
    path('', ApiView.as_view()),
    path('comment', CommentView.as_view()),
]
