from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Sport  # Import the Sport model

@api_view(['GET'])
def home(request):
    sports = Sport.objects.all()
    sports_data = [{"id": sport.id, "name": sport.name, "description": sport.description} for sport in sports]

    return Response({"sports": sports_data})
