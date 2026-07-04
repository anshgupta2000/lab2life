"use client";

export default function PrintStyles() {
    return (
        <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { font-size: 12px; }
          h1 { font-size: 24px; }
          h2 { font-size: 18px; }
          h3 { font-size: 16px; }
          input[type="checkbox"] { 
            width: 12px; 
            height: 12px; 
          }
        }
      `}</style>
    );
}
