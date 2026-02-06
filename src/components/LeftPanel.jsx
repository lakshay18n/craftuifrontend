import { useState } from "react";

const LeftPanel = ({ onGenerate }) => {
  const [framework, setFramework] = useState("HTML + CSS");
  const [prompt, setPrompt] = useState("");

  return (
    <>
      <div className="left-panel">
        <h2 className="title">AI Website Builder</h2>
        <p className="subtitle">Describe what you want to build</p>

        <label className="label">Framework</label>
        <select
          className="select"
          value={framework}
          onChange={(e) => setFramework(e.target.value)}
        >
          <option value="html">HTML + CSS + JS</option>
        </select>

        <label className="label">Prompt</label>
        <textarea
          className="textarea"
          placeholder="Create a modern login page with email and password"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
          className="generate-btn"
          onClick={() => onGenerate({ prompt, framework })}
        >
          ✨ Generate Code
        </button>
      </div>

      <style>{`
        .left-panel {
          width: 35%;
          padding: 24px;
          background: #0b0b10;
          border-right: 2px solid #242429ff;
          color: #ffffffff;
          display: flex;
          flex-direction: column;
        }

        .title {
          color: #a855f7;
          margin-bottom: 4px;
          font-size: 28px;
        }

        .subtitle {
          font-size: 14px;
          color: #ffffffff;
          margin-bottom: 20px;
        }

        .label {
          font-size: 14px;
          margin-bottom: 6px;
        }

        .select,
        .textarea {
          background: #111827;
          border: 1px solid #242429ff;
          border-radius: 8px;
          padding: 10px;
          color: white;
          margin-bottom: 16px;
          outline: none;
          font-size: 14px;
        }

        .textarea {
          min-height: 140px;
          resize: none;
        }

        .generate-btn {
          margin-top: auto;
          padding: 12px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #a855f7, #7c3aed);
          color: white;
          font-size: 15px;
          cursor: pointer;
        }

        .generate-btn:hover {
          opacity: 0.9;
        }

        /* -------- Responsive -------- */
        @media (max-width: 1024px) {
          .left-panel {
            width: 100%;
            border-right: none;
            border-bottom: 2px solid var(--border);
          }
        }

        @media (max-width: 768px) {
          .title {
            font-size: 22px;
          }

          .textarea {
            min-height: 120px;
          }

          .generate-btn {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default LeftPanel;
