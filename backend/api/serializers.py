from rest_framework import serializers
from .models import Comment, Api

class ApiSerializer(serializers.Serializer):
    class Meta:
        model = Api
        fields = ()

class CommentSerializer(serializers.Serializer):
    class Meta:
        model = Comment
        fields = ()
