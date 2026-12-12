"use client";

import { useRef, useState } from "react";
import { Copy, Download, Trash2, Upload } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { MAX_IMPORT_CHARS, importProgressJson } from "@/lib/progress";

export function Backup() {
  const { exportJson, importJson, resetProgress, hydrated } = useProgress();
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [confirm, setConfirm] = useState<"reset" | "restore">();
  const file = useRef<HTMLInputElement>(null);

  function download() {
    const url = URL.createObjectURL(new Blob([exportJson()], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "usnco-guide-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function review(value: string) {
    const parsed = importProgressJson(value);
    if (!parsed) {
      setConfirm(undefined);
      setMessage(
        "Couldn’t read the backup. Use a USNCO Guide progress export. Your progress is unchanged.",
      );
      return;
    }
    setInput(value);
    setConfirm("restore");
    setMessage(
      "This backup contains " +
        parsed.completedLessons.length +
        " completed lessons and " +
        Object.keys(parsed.problemAttempts).length +
        " practice records.",
    );
  }
  function apply() {
    if (confirm === "reset") {
      resetProgress();
      setMessage("Study progress cleared from this browser.");
    } else if (confirm === "restore") {
      setMessage(importJson(input) ? "Backup restored." : "Couldn’t restore this backup.");
    }
    setInput("");
    setConfirm(undefined);
  }
  return (
    <section id="backup" className="backup">
      <h2 className="section-heading">Backup and transfer</h2>
      <p className="mt-2 text-ui text-muted-foreground">
        Save a JSON file before clearing browser data or switching devices. It includes your written
        answers. Restoring a backup replaces the progress on this device.
      </p>
      <div className="flex flex-wrap gap-3 mt-5 items-center">
        <button className="action" disabled={!hydrated} onClick={download}>
          <Download size={16} />
          Download backup
        </button>
        <button className="action" disabled={!hydrated} onClick={() => file.current?.click()}>
          <Upload size={16} />
          Import file
        </button>
        <button
          className="action"
          disabled={!hydrated}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(exportJson());
              setMessage("Backup copied.");
            } catch {
              setMessage("Clipboard unavailable. Download a backup instead.");
            }
          }}
        >
          <Copy size={16} />
          Copy JSON
        </button>
        <button
          className="inline-flex items-center gap-2 text-sm text-destructive"
          disabled={!hydrated}
          onClick={() => {
            setConfirm("reset");
            setMessage("");
          }}
        >
          <Trash2 size={15} />
          Reset progress
        </button>
      </div>
      <input
        type="file"
        accept=".json,application/json"
        hidden
        ref={file}
        onChange={async (e) => {
          const current = e.currentTarget.files?.[0];
          e.currentTarget.value = "";
          setConfirm(undefined);
          if (!current) return;
          if (current.size > MAX_IMPORT_CHARS * 4) {
            setMessage("This file is too large for a progress backup.");
            return;
          }
          try {
            review(await current.text());
          } catch {
            setMessage("Couldn’t read this file.");
          }
        }}
      />
      <details className="mt-5">
        <summary className="text-sm text-primary font-semibold">Paste JSON instead</summary>
        <textarea
          aria-label="Progress backup JSON"
          className="ui-input block w-full my-3"
          rows={4}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setConfirm(undefined);
            setMessage("");
          }}
          spellCheck={false}
        />
        <button
          className="action"
          disabled={!input.trim() || !hydrated}
          onClick={() => review(input)}
        >
          Check backup
        </button>
      </details>
      <p className="text-ui mt-4" role="status">
        {message}
      </p>
      {confirm && (
        <div className="confirm-progress">
          <p>
            {confirm === "reset"
              ? "Remove all lesson progress, answers and bookmarks from this browser?"
              : "Replace this browser’s current progress with the backup?"}
          </p>
          <button
            className="action mr-3"
            onClick={() => {
              setConfirm(undefined);
              setMessage("");
            }}
          >
            Cancel
          </button>
          <button className="action main" onClick={apply}>
            {confirm === "reset" ? "Clear all progress" : "Restore backup"}
          </button>
        </div>
      )}
    </section>
  );
}
