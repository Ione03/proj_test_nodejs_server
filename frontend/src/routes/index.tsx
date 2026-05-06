import { component$, useSignal, useVisibleTask$, $ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { useTheme } from "~/lib/theme-context";
import { themes } from "~/lib/themes";
import type { UploadedFile } from "~/lib/types";

const API_BASE = import.meta.env.PUBLIC_API_URL || "http://localhost:8000/api";

export default component$(() => {
  const { current } = useTheme();
  const activeTheme = themes.find((t) => t.id === current.value);
  const layout = activeTheme?.layout || "classic";

  const files = useSignal<UploadedFile[]>([]);
  const uploading = useSignal(false);
  const message = useSignal("");
  const messageType = useSignal<"success" | "error">("success");
  const dragOver = useSignal(false);

  const fetchFiles = $(async () => {
    try {
      const res = await fetch(`${API_BASE}/files/`);
      const data = await res.json();
      files.value = data.files || [];
    } catch {
      console.error("Failed to fetch files");
    }
  });

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    fetchFiles();
  });

  const showMessage = $((text: string, type: "success" | "error") => {
    message.value = text;
    messageType.value = type;
    setTimeout(() => {
      message.value = "";
    }, 4000);
  });

  const uploadFile = $(async (file: File) => {
    uploading.value = true;
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${API_BASE}/files/upload/`, {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        showMessage(`"${file.name}" uploaded successfully!`, "success");
        fetchFiles();
      } else {
        showMessage(`Failed to upload "${file.name}"`, "error");
      }
    } catch {
      showMessage("Network error during upload", "error");
    } finally {
      uploading.value = false;
    }
  });

  const deleteFile = $(async (id: number, name: string) => {
    try {
      const res = await fetch(`${API_BASE}/files/${id}/delete/`, {
        method: "DELETE",
      });
      if (res.ok || res.status === 204) {
        showMessage(`"${name}" deleted`, "success");
        fetchFiles();
      } else {
        showMessage(`Failed to delete "${name}"`, "error");
      }
    } catch {
      showMessage("Network error during delete", "error");
    }
  });

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // ── Shared UI fragments ──────────────────────────────

  const toastEl = (
    <>
      {message.value && (
        <div
          class={[
            "fixed top-4 right-4 z-50 px-5 py-3 rounded-lg shadow-lg text-white text-sm font-medium transition-all",
            messageType.value === "success" ? "bg-t-success" : "bg-t-danger",
          ]}
        >
          {message.value}
        </div>
      )}
    </>
  );

  const dropzoneEl = (
    <div
      class={[
        "border-2 border-dashed rounded-xl p-10 text-center transition-colors duration-200 cursor-pointer",
        dragOver.value
          ? "border-t-drop-border bg-t-drop-bg"
          : "border-t-border bg-t-bg-surface hover:border-t-accent hover:bg-t-bg-surface-hover",
      ]}
      preventdefault:dragover
      preventdefault:drop
      onDragOver$={() => { dragOver.value = true; }}
      onDragLeave$={() => { dragOver.value = false; }}
      onDrop$={(ev: DragEvent) => {
        dragOver.value = false;
        const droppedFiles = ev.dataTransfer?.files;
        if (droppedFiles && droppedFiles.length > 0) {
          uploadFile(droppedFiles[0]);
        }
      }}
    >
      <div class="flex flex-col items-center gap-3">
        <svg class="w-12 h-12 text-t-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p class="text-t-text-secondary font-medium">
          {uploading.value ? "Uploading..." : "Drag & drop a file here, or click to browse"}
        </p>
        <label class="mt-2 inline-flex items-center px-5 py-2.5 bg-t-accent text-white text-sm font-medium rounded-lg hover:bg-t-accent-hover transition-colors duration-200 cursor-pointer shadow-sm">
          <input
            type="file"
            class="hidden"
            onChange$={(_, target) => {
              const f = target.files?.[0];
              if (f) uploadFile(f);
              target.value = "";
            }}
          />
          Choose File
        </label>
        <p class="text-xs text-t-text-muted">Max file size: 10 MB</p>
      </div>
    </div>
  );

  const fileListEl = (
    <div>
      <h2 class="text-lg font-semibold text-t-text-primary mb-4">
        Uploaded Files ({files.value.length})
      </h2>
      {files.value.length === 0 ? (
        <div class="bg-t-bg-surface rounded-lg border border-t-border p-8 text-center text-t-text-muted transition-colors duration-200">
          No files uploaded yet
        </div>
      ) : (
        <div class="bg-t-bg-surface rounded-lg border border-t-border divide-y divide-t-border-light transition-colors duration-200">
          {files.value.map((f) => (
            <div key={f.id} class="flex items-center justify-between px-5 py-4 hover:bg-t-bg-surface-hover transition-colors duration-200">
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-t-text-primary truncate">{f.original_name}</p>
                <p class="text-xs text-t-text-muted mt-0.5">
                  {formatSize(f.file_size)} &middot; {f.content_type} &middot;{" "}
                  {new Date(f.uploaded_at).toLocaleString()}
                </p>
              </div>
              <div class="flex items-center gap-2 ml-4">
                <a
                  href={f.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 text-xs font-medium text-t-accent-text bg-t-accent-light rounded-md hover:bg-t-accent-light-hover transition-colors duration-200"
                >
                  Download
                </a>
                <button
                  onClick$={() => deleteFile(f.id, f.original_name)}
                  class="px-3 py-1.5 text-xs font-medium text-t-danger bg-t-danger-light rounded-md hover:bg-t-danger-light-hover transition-colors duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ── Layout-specific rendering ─────────────────────────

  if (layout === "dashboard") {
    return (
      <>
        {toastEl}
        <div q:slot="upload">{dropzoneEl}</div>
        <div q:slot="files">{fileListEl}</div>
      </>
    );
  }

  return (
    <div class="space-y-8">
      {toastEl}
      {dropzoneEl}
      {fileListEl}
    </div>
  );
});

export const head: DocumentHead = {
  title: "Test Upload App",
  meta: [
    {
      name: "description",
      content: "Test file upload with Qwik + Django REST API",
    },
  ],
};
