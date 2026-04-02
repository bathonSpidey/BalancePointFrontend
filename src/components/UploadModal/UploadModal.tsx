import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { uploadStatement } from "../../api/upload";
import { useNotification } from "../../context/NotificationContext";
import "./UploadModal.css";

interface Props { open: boolean; onClose: () => void; }

export default function UploadModal({ open, onClose }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addToast, updateToast } = useNotification();

  const reset = () => { setFile(null); setErrorMsg(null); };
  const handleClose = () => { reset(); onClose(); };

  const handleFile = (f: File) => {
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowed.includes(f.type)) { setErrorMsg("Only PDF, JPG or PNG files are supported."); return; }
    setFile(f); setErrorMsg(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleUpload = () => {
    if (!file) return;

    // Close modal immediately
    const toastId = addToast(`Processing ${file.name}...`, "loading");
    handleClose();

    // Process in background
    uploadStatement(file)
      .then(res => {
        updateToast(toastId,
          `✓ ${res.account_name} — ${res.transactions_saved} transactions saved`,
          "success"
        );
      })
      .catch(() => {
        updateToast(toastId, "Upload failed. Please try again.", "error");
      });
  };

  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Upload Statement</h2>
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>

        <div
          className={`upload-dropzone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            style={{ display: "none" }}
            onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
          />
          {file ? (
            <>
              <div className="upload-file-icon">📄</div>
              <p className="upload-file-name">{file.name}</p>
              <p className="upload-file-size">{(file.size / 1024).toFixed(1)} KB</p>
            </>
          ) : (
            <>
              <div className="upload-drop-icon">⬆</div>
              <p className="upload-drop-label">Drop your statement here</p>
              <p className="upload-drop-sub">PDF, JPG or PNG · click to browse</p>
            </>
          )}
        </div>

        {errorMsg && <p className="upload-error">{errorMsg}</p>}

        <div className="modal-footer">
          {file && <button className="btn-ghost" onClick={reset}>Clear</button>}
          <button
            className="btn-primary"
            disabled={!file}
            onClick={handleUpload}
            style={{ marginLeft: "auto" }}
          >
            Upload
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
