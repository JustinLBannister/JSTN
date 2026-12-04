"use client";

import { useState } from "react";
import Upload from "@/components/atoms/Icon/Upload";
import "./file-drop.scss";

type FileDropProps = { id: string; label: string; accept?: string };

// A dashed drop zone over a visually hidden file input. Shows the chosen file's name.
export default function FileDrop({ id, label, accept }: FileDropProps) {
  const [fileName, setFileName] = useState("");
  const [over, setOver] = useState(false);
  return (
    <div className={["jstn-file-drop", over && "jstn-file-drop--drag-over"].filter(Boolean).join(" ")}>
      <div className="jstn-file-drop__head">
        <label htmlFor={id}>{label}</label>
        <span className="jstn-file-drop__flag">Optional</span>
      </div>
      <label
        className="jstn-file-drop__zone"
        htmlFor={id}
        onDragEnter={() => setOver(true)}
        onDragLeave={() => setOver(false)}
        onDrop={() => setOver(false)}
      >
        <Upload className="jstn-file-drop__icon" />
        <span className="jstn-file-drop__hint">{fileName || "Click or drag a file to this area to upload."}</span>
        <input
          className="jstn-file-drop__input"
          id={id}
          name={id}
          type="file"
          accept={accept}
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
        />
      </label>
    </div>
  );
}
