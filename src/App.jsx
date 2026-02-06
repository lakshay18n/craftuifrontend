import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import Loader from "./components/Loader";
import { generateCodeFromBackend } from "./services/geminiApi";

const App = () => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleGenerate = async ({ prompt, framework }) => {
    setLoading(true);
    try {
      const result = await generateCodeFromBackend({ prompt, framework });
      setCode(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="main-layout">
        <LeftPanel onGenerate={handleGenerate} />
        <RightPanel code={code} setCode={setCode} />
      </div>

      <Loader show={loading} />

      {/* App-level responsive CSS */}
      <style>{`
        .app-root {
          height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--bg);
        }

        .main-layout {
          flex: 1;
          display: flex;
          min-height: 0;
        }

        /* Tablet & Mobile */
        @media (max-width: 1024px) {
          .main-layout {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default App;
