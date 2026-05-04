"use client";

import { useState, useRef } from "react";
import { GlassCard } from "@/components/glass-card";
import { Upload, Trash2, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ResumeAdminPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [currentResume, setCurrentResume] = useState<string>("/resume.pdf");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Check if it's a PDF file
      if (selectedFile.type !== "application/pdf") {
        setMessage({ type: 'error', text: "Please upload a PDF file only." });
        return;
      }
      setFile(selectedFile);
      setMessage(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage({ type: 'error', text: "Please select a file first." });
      return;
    }

    setUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await fetch('/api/upload-resume', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setCurrentResume(result.url);
        setMessage({ type: 'success', text: "Resume uploaded successfully!" });
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        const error = await response.json();
        setMessage({ type: 'error', text: error.message || "Upload failed." });
      }
    } catch (error) {
      setMessage({ type: 'error', text: "Network error. Please try again." });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete the current resume?")) {
      return;
    }

    try {
      const response = await fetch('/api/delete-resume', {
        method: 'DELETE',
      });

      if (response.ok) {
        setCurrentResume("");
        setMessage({ type: 'success', text: "Resume deleted successfully!" });
      } else {
        const error = await response.json();
        setMessage({ type: 'error', text: error.message || "Delete failed." });
      }
    } catch (error) {
      setMessage({ type: 'error', text: "Network error. Please try again." });
    }
  };

  return (
    <section className="container-section">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Resume Admin</h1>
          <p className="text-lg text-slate-300">
            Manage your resume uploads
          </p>
        </div>

        {message && (
          <div className={`mb-6 rounded-lg border p-4 flex items-center gap-3 ${
            message.type === 'success' 
              ? 'border-green-500/20 bg-green-500/10 text-green-400' 
              : 'border-red-500/20 bg-red-500/10 text-red-400'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <div className="space-y-6">
          {/* Current Resume Status */}
          <GlassCard>
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
              <FileText size={24} />
              Current Resume
            </h2>
            
            {currentResume ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-white/5">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-cyan-400" />
                    <div>
                      <p className="text-white font-medium">Resume PDF</p>
                      <p className="text-sm text-slate-400">Available for download</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={currentResume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-sm text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/16"
                    >
                      <FileText size={16} />
                      View
                    </a>
                    <button
                      onClick={handleDelete}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400 transition hover:border-red-500/45 hover:bg-red-500/16"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400">
                <FileText size={48} className="mx-auto mb-4 opacity-50" />
                <p>No resume uploaded yet</p>
              </div>
            )}
          </GlassCard>

          {/* Upload New Resume */}
          <GlassCard>
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
              <Upload size={24} />
              Upload New Resume
            </h2>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center">
                <Upload size={48} className="mx-auto mb-4 text-slate-400" />
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                />
                
                <label
                  htmlFor="resume-upload"
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/16"
                >
                  <Upload size={16} />
                  Choose PDF File
                </label>
                
                <p className="mt-4 text-sm text-slate-400">
                  Only PDF files are accepted
                </p>
                
                {file && (
                  <div className="mt-4 p-3 rounded-lg border border-white/10 bg-white/5">
                    <p className="text-white font-medium">{file.name}</p>
                    <p className="text-sm text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                )}
              </div>

              {file && (
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-6 py-3 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/45 hover:bg-cyan-200/16 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload size={16} />
                      Upload Resume
                    </>
                  )}
                </button>
              )}
            </div>
          </GlassCard>

          {/* Instructions */}
          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-4">Instructions</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                Upload only PDF files for your resume
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                The new resume will automatically replace the old one
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                The download button on the resume page will link to the latest uploaded file
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                Keep the file size reasonable for faster loading
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
