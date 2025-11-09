from rest_framework.decorators import api_view
from rest_framework.response import Response 
from .serializers import UserSerializer,LoginSerializer
from .tokenauthentication import TokenAuthentication
from rest_framework import status

@api_view(['POST'])
def register(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"user": UserSerializer(user).data}, status=201)
    return Response(serializer.errors, status=400)

@api_view(['POST'])
def login(request):
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        token = TokenAuthentication.generate_token(payload=serializer.validated_data)
        return Response({"message": "Login successful", 
                         "token": token, 
                         "user": serializer.data}, 
                         status=status.HTTP_200_OK)
    return Response(serializer.errors, 
                    status=status.HTTP_400_BAD_REQUEST)
