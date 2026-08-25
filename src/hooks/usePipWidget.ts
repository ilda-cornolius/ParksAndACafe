import { useCallback, useEffect, useRef, useState } from "react";

type PipWindow = Window & { document: Document };

export function usePipWidget() {
  const [open, setOpen] = useState(false);
  const pipRef = useRef<PipWindow | null>(null);

  const close = useCallback(() => {
    pipRef.current?.close();
    pipRef.current = null;
    setOpen(false);
  }, []);

  const launch = useCallback(async (mount: (doc: Document, win: Window) => void) => {
    const dpi = window.documentPictureInPicture;
    if (!dpi) {
      throw new Error("Floating widget needs Chrome, Edge, or Android Chrome.");
    }
    const pip = await dpi.requestWindow({ width: 280, height: 220 });
    pipRef.current = pip;
    setOpen(true);
    copyStyles(pip.document);
    pip.document.title = "Parks & Cafe";
    pip.document.body.style.margin = "0";
    pip.document.body.style.background = "#0f172a";
    mount(pip.document, pip);
    pip.addEventListener("pagehide", () => {
      pipRef.current = null;
      setOpen(false);
    });
  }, []);

  useEffect(() => () => close(), [close]);

  return { open, launch, close, supported: Boolean(window.documentPictureInPicture) };
}

function copyStyles(target: Document) {
  document.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
    target.head.appendChild(node.cloneNode(true));
  });
}

declare global {
  interface Window {
    documentPictureInPicture?: {
      requestWindow: (options?: { width?: number; height?: number }) => Promise<Window>;
    };
  }
}
