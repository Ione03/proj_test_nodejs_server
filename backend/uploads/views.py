from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response

from .models import UploadedFile
from .serializers import UploadedFileSerializer, FileUploadSerializer


@api_view(['GET'])
def file_list(request):
    """List all uploaded files."""
    files = UploadedFile.objects.all()
    serializer = UploadedFileSerializer(files, many=True, context={'request': request})
    return Response({'files': serializer.data})


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def file_upload(request):
    """Upload a file."""
    serializer = FileUploadSerializer(data=request.data)
    if serializer.is_valid():
        uploaded_file = serializer.validated_data['file']
        instance = UploadedFile.objects.create(
            file=uploaded_file,
            original_name=uploaded_file.name,
            file_size=uploaded_file.size,
            content_type=uploaded_file.content_type or '',
        )
        result = UploadedFileSerializer(instance, context={'request': request})
        return Response(
            {'message': 'File uploaded successfully', 'file': result.data},
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def file_delete(request, pk):
    """Delete an uploaded file."""
    try:
        instance = UploadedFile.objects.get(pk=pk)
    except UploadedFile.DoesNotExist:
        return Response(
            {'error': 'File not found'},
            status=status.HTTP_404_NOT_FOUND,
        )
    instance.file.delete(save=False)
    instance.delete()
    return Response(
        {'message': 'File deleted successfully'},
        status=status.HTTP_204_NO_CONTENT,
    )


@api_view(['GET'])
def health_check(request):
    """Health check endpoint."""
    return Response({'status': 'ok', 'service': 'upload-backend'})
