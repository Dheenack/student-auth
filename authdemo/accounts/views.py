from django.shortcuts import render

# Create your views here.
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def register_user(request):
    if request.method == "POST":
        data = json.loads(request.body)

        User.objects.create_user(
            username=data["username"],
            password=data["password"]
        )

        return JsonResponse({"message": "Registered Successfully"})


@csrf_exempt
def login_user(request):
    if request.method == "POST":
        data = json.loads(request.body)

        user = authenticate(
            username=data["username"],
            password=data["password"]
        )

        if user:
            login(request, user)
            return JsonResponse({"message": "Login Success"})

        return JsonResponse({"message": "Invalid Credentials"})


@csrf_exempt
def logout_user(request):
    logout(request)
    return JsonResponse({"message": "Logged Out"})