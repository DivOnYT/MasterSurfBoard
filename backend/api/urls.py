from django.contrib import admin
from django.urls import path, include
from .views import (
    ListApiModels,
    upload_video, download_video,
    UsersListCreateView, UsersDetailView,
    StarsListCreateView, StarsDetailView,
    VideosListCreateView, VideosDetailView,
    CommentsListCreateView, CommentsDetailView,
    CommentLikeListCreateView, CommentLikeDetailView,
    LikeListCreateView, LikeDetailView,
)

urlpatterns = [
    path('', ListApiModels.as_view(), name='list-api-models'),


    path('download_video/<int:file_id>/', download_video, name='download_file'),
    path('upload_video/', upload_video, name='upload_file'),

    path('users/', UsersListCreateView.as_view(), name='user-list'),
    path('users/<int:pk>/', UsersDetailView.as_view(), name='user-detail'),
    path('stars/', StarsListCreateView.as_view(), name='stars-list'),
    path('stars/<int:pk>/', StarsDetailView.as_view(), name='stars-detail'),
    path('videos/', VideosListCreateView.as_view(), name='videos-list'),
    path('videos/<int:pk>/', VideosDetailView.as_view(), name='videos-detail'),
    path('comments/', CommentsListCreateView.as_view(), name='comments-list'),
    path('comments/<int:pk>/', CommentsDetailView.as_view(), name='comments-detail'),
    path('commentlikes/', CommentLikeListCreateView.as_view(), name='commentlikes-list'),
    path('commentlikes/<int:pk>/', CommentLikeDetailView.as_view(), name='commentlikes-detail'),
    path('likes/', LikeListCreateView.as_view(), name='likes-list'),
    path('likes/<int:pk>/', LikeDetailView.as_view(), name='likes-detail'),
]
