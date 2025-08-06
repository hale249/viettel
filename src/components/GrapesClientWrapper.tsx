"use client";
import { useEffect, useState } from "react";

interface Props {
  html: string;
  css: string;
}

export default function GrapesClientWrapper({ html, css }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const styleId = "grapes-css";

    // Xóa CSS cũ
    const existingStyle = document.getElementById(styleId);
    if (existingStyle) {
      existingStyle.remove();
    }

    // CSS với font custom và FORCE container styles
    const exactCSS = `
      /* Font fallback nếu custom font chưa load */
      .grapes-content * { 
        box-sizing: border-box !important; 
        font-family: 'FS-PFBeauSansPro', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      }
      
      .grapes-content body { 
        margin: 0 !important; 
        font-family: 'FS-PFBeauSansPro', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
        line-height: 1.6 !important;
        color: #374151 !important;
      }
      
      /* EXACT GrapesJS CSS từ API */
      .grapes-content .gjs-row {
        display: table !important;
        padding: 10px !important;
        width: 100% !important;
        margin: 0 !important;
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
      }
      
      .grapes-content .gjs-cell {
        width: 8% !important;
        display: table-cell !important;
        height: 75px !important;
        vertical-align: top !important;
        padding: 10px !important;
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
      }
      
      /* Specific widths từ CSS API */
      .grapes-content #iv8f { width: 30% !important; }
      .grapes-content #ifmv { width: 70% !important; }
      .grapes-content #iacc { 
        color: black !important; 
        max-width: 100% !important;
        height: auto !important;
        border-radius: 8px !important;
      }
      .grapes-content #iw0a3 { 
        padding: 10px !important;
        font-size: 1.125rem !important;
        font-weight: 600 !important;
        color: #1f2937 !important;
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
      }
      
      /* Typography với font custom FORCE */
      .grapes-content h1, .grapes-content h2, .grapes-content h3,
      .grapes-content h4, .grapes-content h5, .grapes-content h6 {
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
        font-weight: 700 !important;
        line-height: 1.2 !important;
        margin-bottom: 1rem !important;
        color: #111827 !important;
      }
      
      .grapes-content p {
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
        margin-bottom: 1rem !important;
        line-height: 1.7 !important;
      }
      
      .grapes-content div {
        font-family: 'FS-PFBeauSansPro', sans-serif !important;
      }
      
      /* Images */
      .grapes-content img {
        max-width: 100% !important;
        height: auto !important;
        border-radius: 8px !important;
      }
      
      /* Responsive */
      @media (max-width: 768px) {
        .grapes-content .gjs-cell {
          width: 100% !important;
          display: block !important;
        }
        
        .grapes-content .gjs-row {
          display: block !important;
        }
        
        .grapes-content #iv8f,
        .grapes-content #ifmv {
          width: 100% !important;
        }
      }
      
      /* Original CSS từ API với prefix */
      ${
        css
          ? css.replace(/([^{}@]+)(\{[^}]*\})/g, (match, selector, rules) => {
              if (selector.trim().startsWith("@")) return match; // Keep media queries
              if (selector.includes(".grapes-content")) return match; // Already prefixed
              const prefixedSelector = selector
                .split(",")
                .map((s) => `.grapes-content ${s.trim()}`)
                .join(", ");
              return `${prefixedSelector}${rules}`;
            })
          : ""
      }
    `;

    // Inject CSS
    const styleElement = document.createElement("style");
    styleElement.id = styleId;
    styleElement.textContent = exactCSS;
    document.head.appendChild(styleElement);

    console.log("✅ EXACT GrapesJS CSS applied");

    return () => {
      const styleElement = document.getElementById("grapes-css");
      if (styleElement) {
        styleElement.remove();
      }
    };
  }, [css]);

  if (!mounted) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  return (
    <div className="w-full">
      {/* Font check */}
      <div
        style={{
          fontFamily: "FS-PFBeauSansPro, Arial, sans-serif",
          fontSize: "14px",
          color: "#666",
          marginBottom: "10px",
        }}
      >
        Font test: FS-PFBeauSansPro {document.fonts ? "✅" : "❌"}
      </div>

      {/* Container test */}
      <div
        style={{
          border: "2px dashed #ccc",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        <strong>Container Test:</strong> This should be contained within
        max-width
      </div>

      <div className="grapes-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      {/* Debug info */}
      <div
        style={{
          fontSize: "12px",
          color: "#999",
          marginTop: "20px",
          border: "1px solid #eee",
          padding: "10px",
        }}
      >
        <strong>Debug:</strong>
        <br />- Container width:{" "}
        {typeof window !== "undefined" ? window.innerWidth : "unknown"}px
        <br />- Font loaded:{" "}
        {typeof document !== "undefined" &&
        document.fonts.check("16px FS-PFBeauSansPro")
          ? "YES"
          : "NO"}
        <br />- CSS length: {css.length} chars
      </div>
    </div>
  );
}
