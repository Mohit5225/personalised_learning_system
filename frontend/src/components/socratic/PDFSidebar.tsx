"use client";

import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Configure worker locally (standard for Next.js to avoid issues)
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

// Sample PDF for demonstration
const SAMPLE_PDF = "https://pdfobject.com/pdf/sample.pdf";

export function PDFSidebar({ isOpen, onClose, className }: PDFSidebarProps) {
  const [numPages, setNumPages] = React.useState<number>(0);
  const [pageNumber, setPageNumber] = React.useState<number>(1);
  const [containerWidth, setContainerWidth] = React.useState<number>(600);
  const containerRef = React.useRef<HTMLDivElement>(null);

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
        <h3 className="text-sm font-medium text-white tracking-wider">REFERENCE MATERIAL</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-zinc-400 hover:text-white">
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 flex justify-center bg-zinc-950/30 min-w-[300px]">
        <Document
          file={SAMPLE_PDF}
          onLoadSuccess={onDocumentLoadSuccess}
          className="flex flex-col items-center"
          loading={
            <div className="flex items-center justify-center h-40 text-zinc-500 text-xs animate-pulse">
              Loading Reference PDF...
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
