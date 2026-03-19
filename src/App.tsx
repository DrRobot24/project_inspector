import { useState, useRef } from "react";
import "./App.css";

type PackageJson = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  scripts?: Record<string, string>;
  [key: string]: unknown;
};

type AnalysisResult = {
  projectType: string;
  stack: string[];
  warnings: string[];
  suggestions: string[];
};

function analyzePackageJson(pkg: PackageJson): AnalysisResult {
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

  const stack: string[] = [];
  const warnings: string[] = [];
  const suggestions: string[] = [];

  if ("next" in deps) {
    stack.push("Next.js", "React");
  } else if ("react" in deps && "vite" in deps) {
    stack.push("React", "Vite");
  } else if ("react" in deps) {
    stack.push("React SPA");
  }
  if ("typescript" in deps) {
    stack.push("TypeScript");
  }

  const projectType =
    "next" in deps
      ? "Next.js app"
      : "vite" in deps && "react" in deps
      ? "React SPA con Vite"
      : "react" in deps
      ? "React SPA"
      : "Progetto generico Node/JS";

  const scripts = pkg.scripts || {};
  if (!scripts.test) {
    warnings.push('Nessuno script di test definito ("test").');
    suggestions.push('Aggiungi uno script "test" (Vitest o Jest).');
  }
  if (!scripts.lint) {
    warnings.push('Nessuno script di linting definito ("lint").');
    suggestions.push('Configura ESLint + Prettier con uno script "lint".');
  }

  if (!deps.typescript) {
    suggestions.push("Valuta l'uso di TypeScript per una codebase piu' robusta.");
  }

  return { projectType, stack, warnings, suggestions };
}

export default function App() {
  const [pkg, setPkg] = useState<PackageJson | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inserted, setInserted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFloppyClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setResult(null);
    setInserted(true);

    try {
      const text = await file.text();
      const json = JSON.parse(text);
      setPkg(json);
      setResult(analyzePackageJson(json));
    } catch (err: unknown) {
      setError("?SYNTAX ERROR - FILE NON VALIDO");
      console.error(err);
    }
  };

  return (
    <div className="crt-screen">
      {/* Header */}
      <div className="retro-header">
        <h1>PROJECT INSPECTOR</h1>
        <div className="version">V 1.0 - FLOPPY EDITION</div>
      </div>

      {/* Boot sequence text */}
      <div className="boot-text">
        **** PROJECT INSPECTOR V1 ****<br />
        64K RAM SYSTEM. PRONTO.<br />
        <br />
        <span className="ready">READY.</span>
        <span className="cursor-blink" />
      </div>

      {/* Floppy disk zone */}
      <div className="floppy-zone">
        <div
          className={`floppy-disk${inserted ? " inserted" : ""}`}
          onClick={handleFloppyClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter") handleFloppyClick(); }}
        >
          {/* Metal slider is done via ::before and ::after */}
          <div className="floppy-label">
            <div className="floppy-label-text">
              PACKAGE.JSON
            </div>
            <div className="floppy-label-line" />
            <div className="floppy-label-text">
              ANALYZER DISK
            </div>
          </div>
        </div>
        <div className="floppy-slot" />

        <input
          ref={fileInputRef}
          className="hidden-input"
          type="file"
          accept="application/json"
          onChange={handleFileChange}
        />

        <div className={`insert-text${!result && !error ? " blinking" : ""}`}>
          {!result && !error
            ? ">> INSERISCI FLOPPY DISK <<"
            : "DISCO INSERITO. LETTURA..."}
        </div>
      </div>

      {/* Error */}
      {error && <div className="retro-error">{error}</div>}

      {/* Results */}
      {result && (
        <div className="results-panel">
          <h2>/// ANALISI COMPLETATA ///</h2>

          <div className="result-section">
            <div className="result-label">TIPO PROGETTO:</div>
            <div className="result-value">{result.projectType.toUpperCase()}</div>
          </div>

          {result.stack.length > 0 && (
            <div className="result-section">
              <h3>STACK RILEVATO</h3>
              <ul className="retro-list">
                {result.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {result.warnings.length > 0 && (
            <div className="result-section">
              <h3>! WARNING !</h3>
              <ul className="retro-list warnings">
                {result.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {result.suggestions.length > 0 && (
            <div className="result-section">
              <h3>* SUGGERIMENTI *</h3>
              <ul className="retro-list suggestions">
                {result.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Raw JSON */}
      {pkg && (
        <details className="retro-details">
          <summary>[+] VISUALIZZA PACKAGE.JSON RAW</summary>
          <pre>{JSON.stringify(pkg, null, 2)}</pre>
        </details>
      )}

      {/* Footer */}
      <div className="retro-footer">
        (C) 2026 PROJECT INSPECTOR - TUTTI I DIRITTI RISERVATI
      </div>
    </div>
  );
}
