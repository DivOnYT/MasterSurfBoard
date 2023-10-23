from django.db import models


# Create your models here.

class Api(models.Model):
    pass

class File(models.Model):
    id = models.AutoField(primary_key=True)
    content = models.BinaryField()

class Users(models.Model):
    Nom = models.CharField(max_length=255)
    Prenom = models.CharField(max_length=255)
    pseudo = models.CharField(max_length=255)
    Account_creation = models.IntegerField()
    avatar = models.TextField()
    sub_plan = models.CharField(max_length=255)
    Sex = models.IntegerField()
    tags = models.TextField()

class Stars(models.Model):
    id_user = models.ForeignKey(Users, on_delete=models.CASCADE)
    stars = models.IntegerField()

class Videos(models.Model):
    id_user = models.ForeignKey(Users, on_delete=models.CASCADE)
    id_stars = models.ForeignKey(Stars, on_delete=models.CASCADE)
    id_src = models.ForeignKey(File, on_delete=models.CASCADE)
    likes = models.IntegerField()
    shared = models.IntegerField()
    postedHour = models.IntegerField()
    postedDate = models.IntegerField()
    source = models.BinaryField()
    back_src = models.BinaryField()
    description = models.TextField()
    size = models.IntegerField()


class Comments(models.Model):
    id_Video = models.ForeignKey(Videos, on_delete=models.CASCADE)
    id_user = models.ForeignKey(Users, on_delete=models.CASCADE)
    Comment = models.TextField()
    likes = models.IntegerField()

class CommentLike(models.Model):
    id_Comment = models.ForeignKey(Comments, on_delete=models.CASCADE)
    id_user = models.ForeignKey(Users, on_delete=models.CASCADE)

class Like(models.Model):
    id_user = models.ForeignKey(Users, on_delete=models.CASCADE)
    id_Video = models.ForeignKey(Videos, on_delete=models.CASCADE)