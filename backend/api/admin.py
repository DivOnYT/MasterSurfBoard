from django.contrib import admin
from api.models import *


class FileAdmin(admin.ModelAdmin):

    list_display = ('id', 'content')


class usersAdmin(admin.ModelAdmin):

    list_display = ('Nom', 'Prenom', 'pseudo', 'Account_creation', 'avatar', 'sub_plan', 'Sex', 'tags')


class StarsAdmin(admin.ModelAdmin):

    list_display = ('id_user', 'stars')

class VideosAdmin(admin.ModelAdmin):

    list_display = ('id_user', 'id_stars', 'id_src', 'likes', 'shared', 'postedHour', 'postedDate', 'back_src', 'description')

class CommentsAdmin(admin.ModelAdmin):

    list_display = ('id_Video', 'id_user', 'Comment', 'likes')

class CommentLikeAdmin(admin.ModelAdmin):

    list_display = ('id_Comment', 'id_user')

class LikeAdmin(admin.ModelAdmin):

    list_display = ('id_user', 'id_Video')


admin.site.register(File, FileAdmin)
admin.site.register(Users, usersAdmin)
admin.site.register(Stars, StarsAdmin)
admin.site.register(Videos, VideosAdmin)
admin.site.register(Comments, CommentsAdmin)
admin.site.register(CommentLike, CommentLikeAdmin)
admin.site.register(Like, LikeAdmin)