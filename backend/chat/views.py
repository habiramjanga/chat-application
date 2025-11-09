from rest_framework import viewsets, filters
from django.contrib.auth import get_user_model
from .serializers import UserSerializer, ChatRoomSerializer 
from .models import ChatRoom
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

User = get_user_model()

@api_view(["GET"])
def get_user_list(request):
    users = User.objects.all().values("id", "username", "email")
    return Response(list(users))

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["email"]

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def open_chat(request):
    other_user_id = request.data.get("user_id")
    if not other_user_id:
        return Response({"error": "user_id is required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        other_user = User.objects.get(id=other_user_id)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    current_user = request.user

    # Find existing room with exactly these two participants
    rooms = ChatRoom.objects.filter(participants=current_user).filter(participants=other_user)

    if rooms.exists():
        room = rooms.first()
    else:
        # create new room
        room = ChatRoom.objects.create()
        room.participants.set([current_user, other_user])

    serializer = ChatRoomSerializer(room)
    return Response(serializer.data, status=200)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_friends(request):
    current_user = request.user
    rooms = ChatRoom.objects.filter(participants=current_user)  # Assuming you have a ManyToMany relationship for friends
    serializer = ChatRoomSerializer(rooms, many=True)
    return Response(serializer.data, status=200)
