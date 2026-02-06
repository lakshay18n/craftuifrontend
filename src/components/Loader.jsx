const Loader = ({ show }) => {
  if (!show) return null;

  return (
    <div className="loader-overlay">
      <div className="loader-box">
        <div className="spinner"></div>
        <span>Generating UI…</span>
      </div>

      <style>{`
        .loader-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(6px);
        }

        .loader-box {
          background: var(--panel);
          color: var(--text);
          padding: 20px 28px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          font-size: 14px;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(168, 85, 247, 0.3);
          border-top-color: #a855f7;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* -------- Responsive -------- */
        @media (max-width: 768px) {
          .loader-box {
            padding: 16px 20px;
            font-size: 13px;
          }

          .spinner {
            width: 18px;
            height: 18px;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
