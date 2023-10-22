from django.shortcuts import render
from rest_framework import generics
from .serializers import CommentSerializer, ApiSerializer
from .models import Comment, Api

# Create your views here.


class ApiView(generics.CreateAPIView):
    queryset = Api.objects.all()
    serializer_class = ApiSerializer


class CommentView(generics.CreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer