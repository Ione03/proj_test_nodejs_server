export interface UploadedFile {
  id: number;
  file: string;
  original_name: string;
  file_size: number;
  content_type: string;
  uploaded_at: string;
}

export interface UploadPageProps {
  files: UploadedFile[];
  uploading: boolean;
  dragOver: boolean;
  message: string;
  messageType: "success" | "error";
  onUpload$: (file: File) => void;
  onDelete$: (id: number, name: string) => void;
  onDragOver$: () => void;
  onDragLeave$: () => void;
  onDrop$: (ev: DragEvent) => void;
  formatSize: (bytes: number) => string;
}
