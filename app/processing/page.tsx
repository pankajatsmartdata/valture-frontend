"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';

export default function DataProcessing() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    setUploadStatus('idle');
    setErrorMessage('');
    
    // Check if file is CSV or XLSX
    const isCSV = selectedFile.name.endsWith('.csv') || selectedFile.type === 'text/csv';
    const isXLSX = selectedFile.name.endsWith('.xlsx') || selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || selectedFile.type === 'application/vnd.ms-excel';
    
    if (isCSV || isXLSX) {
      setFile(selectedFile);
    } else {
      setFile(null);
      setUploadStatus('error');
      setErrorMessage('Please upload a valid CSV or Excel (.xlsx) file.');
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
    setUploadStatus('idle');
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch('/api/files/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      setUploadStatus('success');
    } catch (error) {
      console.error('Error uploading file:', error);
      setUploadStatus('error');
      setErrorMessage('Failed to upload file. Please try again or verify the API endpoint is running.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 font-sans selection:bg-stone-300">
      {/* Navigation */}
      <nav className="fixed w-full backdrop-blur-md bg-[#FDFBF7]/80 border-b border-stone-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/home" className="text-xl font-bold bg-gradient-to-r from-stone-800 to-stone-600 bg-clip-text text-transparent flex items-center gap-2">
            <svg className="w-6 h-6 text-stone-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Valture
          </Link>
          <div className="flex gap-6">
            <Link href="/home" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">
              Home
            </Link>
            <Link href="/" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">
              Back to Root
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <div className="space-y-8">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900 mb-4">
              Data Processing
            </h1>
            <p className="text-lg text-stone-600 max-w-2xl">
              Upload your dataset to begin the automated engineering pipeline. We currently support CSV and Excel (.xlsx) formats, but will open to other tabular formats soon.
            </p>
          </div>

          <div 
            className={`mt-10 p-12 border-2 border-dashed rounded-3xl transition-all duration-200 flex flex-col items-center justify-center text-center
              ${isDragging 
                ? 'border-stone-800 bg-stone-100' 
                : 'border-stone-300 bg-white hover:border-stone-400'
              }
              ${uploadStatus === 'success' ? 'border-green-400 bg-green-50/50' : ''}
              ${uploadStatus === 'error' ? 'border-red-300 bg-red-50/50' : ''}
              shadow-sm hover:shadow-md
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              accept=".csv,.xlsx"
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />

            {!file ? (
              <div className="py-8">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-stone-100 flex items-center justify-center mb-6 text-stone-500 shadow-inner">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-stone-800 mb-3">Upload your data</h3>
                <p className="text-stone-500 mb-8 max-w-md mx-auto leading-relaxed">
                  Drag and drop your CSV or Excel file here, or click the button below to browse your local machine.
                </p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="px-8 py-3 bg-stone-100 text-stone-800 font-semibold rounded-full border border-stone-200 hover:bg-stone-200 transition-all shadow-sm hover:shadow active:scale-95"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="w-full max-w-lg mx-auto py-4">
                <div className="flex items-center p-5 bg-stone-50 rounded-2xl border border-stone-200 shadow-sm mb-8">
                  <div className="w-14 h-14 rounded-xl bg-stone-200 flex items-center justify-center text-stone-600 mr-5 shrink-0">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-stone-900 font-semibold text-lg truncate mb-1">{file.name}</p>
                    <p className="text-stone-500 text-sm font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  {!isUploading && uploadStatus !== 'success' && (
                    <button 
                      onClick={() => setFile(null)}
                      className="p-2 ml-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove file"
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>

                {uploadStatus === 'error' && (
                  <div className="mb-8 p-4 bg-red-50 rounded-xl border border-red-200 text-red-600 text-sm text-left flex items-start gap-3">
                    <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <p>{errorMessage}</p>
                  </div>
                )}
                
                {uploadStatus === 'success' && (
                  <div className="mb-8 p-5 bg-green-50 rounded-xl border border-green-200 text-green-700 flex items-start gap-4 text-left shadow-sm">
                    <div className="bg-green-100 p-1.5 rounded-full shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-lg">Upload Complete!</p>
                      <p className="text-green-600 mt-1">Your data has been successfully uploaded to the processing pipeline.</p>
                    </div>
                  </div>
                )}

                {uploadStatus !== 'success' && (
                  <button 
                    onClick={handleUpload}
                    disabled={isUploading}
                    className={`w-full py-4 rounded-xl font-bold shadow-md transition-all flex justify-center items-center gap-3 text-lg
                      ${isUploading 
                        ? 'bg-stone-300 text-stone-500 cursor-not-allowed' 
                        : 'bg-stone-900 text-[#FDFBF7] hover:bg-stone-800 hover:shadow-lg active:scale-[0.98]'
                      }
                    `}
                  >
                    {isUploading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-6 w-6 text-stone-500" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Uploading...
                      </>
                    ) : (
                      'Upload & Process Data'
                    )}
                  </button>
                )}
                
                {uploadStatus === 'success' && (
                  <button 
                    onClick={() => { setFile(null); setUploadStatus('idle'); }}
                    className="w-full py-4 bg-stone-100 text-stone-800 hover:bg-stone-200 border border-stone-200 rounded-xl font-bold shadow-sm transition-all active:scale-[0.98]"
                  >
                    Upload Another Dataset
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
