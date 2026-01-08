
import React, { useState } from 'react';
import { HeartReport } from '../types';
import { FileDown, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface PdfGeneratorProps {
  report: HeartReport;
  elementId: string;
}

const PdfGenerator: React.FC<PdfGeneratorProps> = ({ report, elementId }) => {
  const [status, setStatus] = useState<'idle' | 'generating' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const generatePdf = async () => {
    setStatus('generating');
    setErrorMsg(null);

    try {
      const element = document.getElementById(elementId);
      if (!element) throw new Error("Diagnostic report view not found in DOM.");

      // Temporarily show the report for capture - use absolute positioning to avoid layout shift
      const originalStyle = element.getAttribute('style') || '';
      element.style.display = 'block';
      element.style.position = 'absolute';
      element.style.left = '-9999px';
      element.style.top = '0';

      // Wait a bit for charts/renders to settle if any
      await new Promise(r => setTimeout(r, 500));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 800,
      });

      // Restore style
      element.setAttribute('style', originalStyle);
      element.style.display = 'none';

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // Calculate how many pages we need
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add subsequent pages
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Cardiac_Report_${report.patient.name || 'Patient'}.pdf`);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error("PDF Synthesis Failed:", err);
      setErrorMsg("Failed to generate report.");
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={generatePdf}
        disabled={status === 'generating'}
        className={`flex items-center gap-3 px-12 py-5 rounded-xl font-bold transition-all shadow-2xl active:scale-95 ${status === 'generating' ? 'bg-slate-700 cursor-not-allowed' :
          status === 'success' ? 'bg-emerald-600 text-white' :
            status === 'error' ? 'bg-red-600 text-white' :
              'bg-rose-600 hover:bg-rose-500 text-white'
          }`}
      >
        {status === 'generating' ? <Loader2 className="w-5 h-5 animate-spin" /> :
          status === 'success' ? <CheckCircle className="w-5 h-5" /> :
            status === 'error' ? <AlertCircle className="w-5 h-5" /> :
              <FileDown className="w-5 h-5" />}

        {status === 'generating' ? 'Generating Report...' :
          status === 'success' ? 'Report Downloaded' :
            status === 'error' ? 'Retry Generation' :
              'Download PDF Report'}
      </button>

      {errorMsg && (
        <p className="text-red-400 text-[10px] font-medium flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> {errorMsg}
        </p>
      )}
    </div>
  );
};

export default PdfGenerator;
