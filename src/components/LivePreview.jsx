const LivePreview = ({ code = "" }) => {
  return (
    <div className="preview-container">
      {code ? (
        <iframe
          title="Live Preview"
          srcDoc={code}
          sandbox="allow-scripts"
        />
      ) : (
        <div className="preview-placeholder">
          Live preview will appear here
        </div>
      )}

      <style>{`
        .preview-container {
          width: 100%;
          height: 100%;
          background: var(--panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
        }

        iframe {
          width: 100%;
          height: 100%;
          border: none;
          background: white;
        }

        .preview-placeholder {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          font-size: 14px;
        }

        /* -------- Responsive -------- */
        @media (max-width: 768px) {
          .preview-container {
            min-height: 320px;
            border-radius: 8px;
          }
        }
      `}</style>
    </div>
  );
};

export default LivePreview;
