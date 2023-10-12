from django.shortcuts import render
from rest_framework import generics
from .serializers import CommentSerializer
from .models import Comment

# Create your views here.


class CommentView(generics.CreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer