import { useState } from "react";
import CodeEditor from "./CodeEditor";
import LivePreview from "./LivePreview";
import {
  copyCode,
  exportCode,
  openInNewTab,
} from "../utils/codeActions";

const RightPanel = ({ code, setCode }) => {
  const [activeTab, setActiveTab] = useState("code");

  return (
    <>
      <div className="right-panel">
        <div className="top-bar">
          <div className="tabs">
            <button
              className={activeTab === "code" ? "tab active" : "tab"}
              onClick={() => setActiveTab("code")}
            >
              Code
            </button>
            <button
              className={activeTab === "preview" ? "tab active" : "tab"}
              onClick={() => setActiveTab("preview")}
            >
              Preview
            </button>
          </div>

          <div className="actions">
            <button onClick={() => copyCode(code)}>📋</button>
            <button onClick={() => exportCode(code)}>⬇️</button>
            <button onClick={() => openInNewTab(code)}>🔗</button>
          </div>
        </div>

        <div className="content">
          {activeTab === "code" ? (
            <CodeEditor code={code} setCode={setCode} />
          ) : (
            <LivePreview code={code} />
          )}
        </div>
      </div>

      <style>{`
        .right-panel {
          width: 65%;
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #0b0b10;
          min-height: 0;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          border-bottom: 2px solid #242429ff;
          background: var(--panel);
        }

        .tabs {
          display: flex;
          gap: 8px;
        }

        .tab {
          padding: 8px 16px;
          background: #1a1a2e;
          border: none;
          border-radius: 8px;
          color: #ffffffff;
          cursor: pointer;
          font-size: 14px;
        }

        .tab.active {
          background: #a855f7;
          color: #fff;
        }

        .actions {
          display: flex;
          gap: 8px;
        }

        .actions button {
          padding: 8px 10px;
          background: #1a1a2e;
          border: none;
          border-radius: 8px;
          color: var(--text);
          cursor: pointer;
          font-size: 14px;
        }

        .actions button:hover {
          background: #a855f7;
          color: white;
        }

        .content {
          flex: 1;
          min-height: 0;
          padding: 12px;
          display: flex;
        }

        /* -------- Responsive -------- */
        @media (max-width: 1024px) {
          .right-panel {
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .top-bar {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
          }

          .tabs {
            justify-content: center;
          }

          .actions {
            justify-content: center;
          }

          .tab {
            padding: 6px 12px;
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
};

export default RightPanel;
