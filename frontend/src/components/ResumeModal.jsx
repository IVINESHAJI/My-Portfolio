import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  FileText,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PROFILE } from '../data/profileData';
import { downloadResumePdf, fetchResumeBytes } from '../utils/resumeDownload';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const PdfPageCanvas = ({ pdfDoc, pageNumber, scale }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderTask = page.render({ canvasContext: context, viewport });
        await renderTask.promise;
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException') {
          console.error('PDF page render error:', err);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, scale]);

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800">
      <canvas ref={canvasRef} className="block max-w-full h-auto" />
    </div>
  );
};

const ResumeModal = ({ isOpen, onClose, onSwitchToResumeSheet }) => {
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scale, setScale] = useState(1.25);
  const [downloadState, setDownloadState] = useState('idle');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    let cancelled = false;
    let loadingTask = null;

    const loadPdf = async () => {
      setLoading(true);
      setError('');
      try {
        const buffer = await fetchResumeBytes();
        if (cancelled) return;
        loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const doc = await loadingTask.promise;
        if (cancelled) {
          doc.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to load PDF:', err);
          setError('Could not render PDF preview. Use the Interactive Sheet or Download PDF.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy();
      }
      setPdfDoc((prev) => {
        if (prev) prev.destroy();
        return null;
      });
    };
  }, [isOpen]);

  const handleDownload = async () => {
    setDownloadState('downloading');
    try {
      await downloadResumePdf();
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2500);
    } catch {
      setDownloadState('error');
      window.setTimeout(() => setDownloadState('idle'), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[90vh] bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50"
            >
              {PROFILE.name} — Resume
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
              {PROFILE.role}
              {numPages > 0 ? ` · ${numPages} pages` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Zoom Controls */}
            {pdfDoc && (
              <div className="hidden sm:inline-flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.15).toFixed(2))))}
                  aria-label="Zoom out"
                  className="min-h-[36px] px-2.5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.min(2.0, Number((s + 0.15).toFixed(2))))}
                  aria-label="Zoom in"
                  className="min-h-[36px] px-2.5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onSwitchToResumeSheet();
                onClose();
              }}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Interactive Sheet</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSwitchToResumeSheet();
                onClose();
                window.setTimeout(() => window.print(), 250);
              }}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadState === 'downloading'}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {downloadState === 'done' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {downloadState === 'downloading' ? 'Preparing...' : 'Download PDF'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Native Canvas PDF Renderer (Zero iframe, never blocked by Chrome) */}
        <div className="flex-1 overflow-y-auto bg-zinc-100 dark:bg-zinc-950 p-4 sm:p-8">
          {loading && (
            <div className="h-full min-h-[300px] flex items-center justify-center">
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Rendering resume pages...
              </div>
            </div>
          )}

          {error && (
            <div className="max-w-md mx-auto my-12 p-6 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl text-center space-y-4">
              <AlertCircle className="w-6 h-6 text-zinc-500 mx-auto" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{error}</p>
              <button
                type="button"
                onClick={() => {
                  onSwitchToResumeSheet();
                  onClose();
                }}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                Open Interactive Resume Sheet
              </button>
            </div>
          )}

          {!loading && !error && pdfDoc && (
            <div className="flex flex-col items-center gap-6">
              {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
                <div key={pageNum} className="space-y-2 max-w-full">
                  <PdfPageCanvas pdfDoc={pdfDoc} pageNumber={pageNum} scale={scale} />
                  <div className="text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                    Page {pageNum} of {numPages}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
