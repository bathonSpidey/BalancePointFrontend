import { useRef, useState } from "react";
import { uploadStatement } from "../../api/upload";
import "./UploadModal.css";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "uploading" | "success" | "error";

export default function UploadModal({ open, onClose }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<{
    account_name: string;
    transactions_saved: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setFile(null);
    setStatus("idle");
    setResult(null);
    setErrorMsg(null);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFile = (f: File) => {
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowed.includes(f.type)) {
      setErrorMsg("Only PDF, JPG or PNG files are supported.");
      return;
    }
    setFile(f);
    setErrorMsg(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus("uploading");
    try {
      const res = await uploadStatement(file);
      setResult({
        account_name: res.account_name,
        transactions_saved: res.transactions_saved,
      });
      setStatus("success");
    } catch (e) {
      setErrorMsg("Upload failed. Please try again.");
      setStatus("error");
    }
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Upload Statement</h2>
          <button className="modal-close" onClick={handleClose}>
            ✕
          </button>
        </div>

        {status === "success" && result ? (
          <div className="upload-success">
            <div className="upload-success-icon">✓</div>
            <p className="upload-success-title">Statement processed</p>
            <p className="upload-success-sub">
              <span>{result.account_name}</span> — {result.transactions_saved}{" "}
              transactions saved
            </p>
            <button
              className="btn-primary"
              style={{ marginTop: "1.5rem", width: "100%" }}
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div
              className={`upload-dropzone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: "none" }}
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFile(e.target.files[0]);
                }}
              />
              {file ? (
                <>
                  <div className="upload-file-icon">📄</div>
                  <p className="upload-file-name">{file.name}</p>
                  <p className="upload-file-size">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </>
              ) : (
                <>
                  <div className="upload-drop-icon">⬆</div>
                  <p className="upload-drop-label">Drop your statement here</p>
                  <p className="upload-drop-sub">
                    PDF, JPG or PNG · click to browse
                  </p>
                </>
              )}
            </div>

            {errorMsg && <p className="upload-error">{errorMsg}</p>}

            <div className="modal-footer">
              {file && (
                <button className="btn-ghost" onClick={reset}>
                  Clear
                </button>
              )}
              <button
                className="btn-primary"
                disabled={!file || status === "uploading"}
                onClick={handleUpload}
                style={{ marginLeft: "auto" }}
              >
                {status === "uploading" ? "Processing..." : "Upload"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
