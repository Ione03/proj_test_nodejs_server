from rest_framework import serializers
from .models import UploadedFile


class UploadedFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UploadedFile
        fields = ['id', 'file', 'original_name', 'file_size', 'content_type', 'uploaded_at']
        read_only_fields = ['id', 'original_name', 'file_size', 'content_type', 'uploaded_at']


class FileUploadSerializer(serializers.Serializer):
    file = serializers.FileField()
