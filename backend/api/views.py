from django.http import HttpResponse, JsonResponse
from django.shortcuts import render, get_object_or_404
from rest_framework import generics

from django.apps import apps
from .serializers import ApiSerializer, UsersSerializer, StarsSerializer, VideosSerializer, CommentsSerializer, CommentLikeSerializer, LikeSerializer
from .models import Api, Users, Stars, Videos, Comments, CommentLike, Like, File

from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response

def upload_video(request):
    if request.method == 'POST' and request.FILES['file']:
        uploaded_file = request.FILES['file']
        file = File(name=uploaded_file.name, content=uploaded_file.read())
        file.save()
        return JsonResponse({'message': 'File uploaded successfully'})
    return render(request, 'upload_form.html')

def download_video(request, file_id):
    file = get_object_or_404(File, id=file_id)
    response = HttpResponse(file.content, content_type='application/octet-stream')
    response['Content-Disposition'] = f'attachment; filename="{file.name}"'
    return response


class ListApiModels(APIView):
    def get(self, request, format=None):
        model_list = []

        # Obtenez la liste de tous les modules Django enregistrés
        installed_apps = apps.get_app_configs()

        for app in installed_apps:
            # Obtenez les noms de modèle de chaque module Django
            models = app.get_models()
            for model in models:
                model_list.append(model.__name__)

        # Vous pouvez mettre à jour d'autres champs de l'objet Api ici si nécessaire

        # Créez une liste unique de modèles (éviter les doublons)
        unique_model_list = list(set(model_list))

        return Response(unique_model_list)

class UsersListCreateView(generics.ListCreateAPIView):
    queryset = Users.objects.all()
    serializer_class = UsersSerializer

class UsersDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Users.objects.all()
    serializer_class = UsersSerializer

class StarsListCreateView(generics.ListCreateAPIView):
    queryset = Stars.objects.all()
    serializer_class = StarsSerializer

class StarsDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Stars.objects.all()
    serializer_class = StarsSerializer

class VideosListCreateView(generics.ListCreateAPIView):
    queryset = Videos.objects.all()
    serializer_class = VideosSerializer

class VideosDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Videos.objects.all()
    serializer_class = VideosSerializer

class CommentsListCreateView(generics.ListCreateAPIView):
    queryset = Comments.objects.all()
    serializer_class = CommentsSerializer

class CommentsDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Comments.objects.all()
    serializer_class = CommentsSerializer

class CommentLikeListCreateView(generics.ListCreateAPIView):
    queryset = CommentLike.objects.all()
    serializer_class = CommentLikeSerializer

class CommentLikeDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = CommentLike.objects.all()
    serializer_class = CommentLikeSerializer

class LikeListCreateView(generics.ListCreateAPIView):
    queryset = Like.objects.all()
    serializer_class = LikeSerializer

class LikeDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Like.objects.all()
    serializer_class = LikeSerializer
