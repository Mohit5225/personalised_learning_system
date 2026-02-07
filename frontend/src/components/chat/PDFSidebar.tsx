"use client";

import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Configure worker locally (standard for Next.js to avoid issues)
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function PDFSidebar({ isOpen, onClose, className }: PDFSidebarProps) {
  const [numPages, setNumPages] = React.useState<number>(0);
  const [pageNumber, setPageNumber] = React.useState<number>(1);
  const [containerWidth, setContainerWidth] = React.useState<number>(600);
  const [uploadedPDF, setUploadedPDF] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string>("");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    // Only calculate width if open or opening
    if (isOpen && containerRef.current) {
      const updateWidth = () => {
        if (containerRef.current) {
          // Update to use clientWidth directly, ensure it doesn't return 0 unexpectedly during transition
          const width = containerRef.current.clientWidth;
          if (width > 0) {
            setContainerWidth(width - 48); // minus padding
          }
        }
      };

      // Interval to check width during transition
      const interval = setInterval(updateWidth, 50);
      // Stop checking after transition is likely done
      const timeout = setTimeout(() => {
        clearInterval(interval);
        updateWidth();
      }, 400);

      window.addEventListener('resize', updateWidth);
      return () => {
        window.removeEventListener('resize', updateWidth);
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isOpen]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      // Create a URL for the uploaded file
      const fileURL = URL.createObjectURL(file);
      setUploadedPDF(fileURL);
      setFileName(file.name);
      setPageNumber(1);
      setNumPages(0);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  // We don't return null if !isOpen because we want to animate the width.
  // Instead, we use CSS to hide content when closed if needed, or just let overflow-hidden handle it.

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-col h-full bg-zinc-950 border-l border-zinc-800/50 backdrop-blur-xl transition-all duration-300 ease-in-out shrink-0",
        isOpen ? "w-[35vw] opacity-100 border-l" : "w-0 opacity-0 border-none overflow-hidden",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800/50 bg-zinc-900/50 min-w-[300px]">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white tracking-wider">
            {fileName || "REFERENCE MATERIAL"}
          </h3>
          {fileName && (
            <p className="text-xs text-zinc-500 mt-0.5 truncate">{fileName}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleUploadClick}
            className="h-8 w-8 text-zinc-400 hover:text-cyan-400 transition-colors"
            title="Upload PDF"
          >
            <Upload className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 flex justify-center bg-zinc-950/30 min-w-[300px]">
        {uploadedPDF ? (
          <Document
            file={uploadedPDF}
            onLoadSuccess={onDocumentLoadSuccess}
            className="flex flex-col items-center"
            loading={
              <div className="flex items-center justify-center h-40 text-zinc-500 text-xs animate-pulse">
                Loading PDF...
              </div>
            }
          >
            <Page
              pageNumber={pageNumber}
              width={containerWidth > 0 ? containerWidth : 200}
              className="shadow-2xl mb-4 border border-zinc-800"
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="mb-6 p-8 rounded-full bg-zinc-900/50 border border-zinc-800/50">
              <Upload className="w-12 h-12 text-zinc-600" />
            </div>
            <h4 className="text-lg font-medium text-white mb-2">No PDF Uploaded</h4>
            <p className="text-sm text-zinc-500 mb-6 max-w-xs">
              Upload a PDF file to view it here as reference material
            </p>
            <Button
              onClick={handleUploadClick}
              className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload PDF
            </Button>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      {numPages > 0 && (
        <div className="p-4 border-t border-zinc-800/50 bg-zinc-900/80 backdrop-blur flex items-center justify-center gap-4 min-w-[300px]">
          <Button
            variant="ghost"
            size="icon"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber(prev => prev - 1)}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-xs text-zinc-400 font-mono">
            Page {pageNumber} of {numPages}
          </span>
          <Button
            variant="ghost"
            size="icon"
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber(prev => prev + 1)}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
