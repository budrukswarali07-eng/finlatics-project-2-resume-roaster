import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

const UploadDropzone = ({ file, onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped && dropped.type === 'application/pdf') {
      onFileSelect(dropped);
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      onFileSelect(selected);
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => !file && inputRef.current?.click()}
      className={`border-2 border-dashed rounded-2xl p-8 text-center transition cursor-pointer ${
        isDragging
          ? 'border-orange-500 bg-orange-500/10'
          : file
          ? 'border-green-500/50 bg-zinc-900/80 cursor-default'
          : 'border-zinc-700 hover:border-orange-500/60 bg-zinc-900/40'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={handleChange}
        className="hidden"
      />

      {file ? (
        <div className="flex items-center justify-between max-w-md mx-auto bg-zinc-800/80 px-4 py-3 rounded-xl border border-zinc-700">
          <div className="flex items-center gap-3 overflow-hidden">
            <FileText className="w-6 h-6 text-orange-400 shrink-0" />
            <div className="text-left truncate">
              <p className="text-sm font-medium text-white truncate">{file.name}</p>
              <p className="text-xs text-zinc-400">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onFileSelect(null);
            }}
            className="p-1.5 rounded-lg hover:bg-zinc-700 text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="p-3 rounded-full bg-orange-500/10 text-orange-500 mb-3">
            <UploadCloud className="w-8 h-8" />
          </div>
          <p className="text-base font-medium text-zinc-200">
            Drag & drop your resume PDF here, or <span className="text-orange-400 underline">browse</span>
          </p>
          <p className="text-xs text-zinc-500 mt-1">PDF only, up to 5MB</p>
        </div>
      )}
    </div>
  );
};

export default UploadDropzone;