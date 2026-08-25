import { useEffect } from "react";
import { useAppState } from "@/context/AppState";

type SpeechRec = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { results: ArrayLike<{ isFinal?: boolean; 0?: { transcript?: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function getRecognizer(): SpeechRec | null {
  const Ctor = (window as Window & {
    SpeechRecognition?: new () => SpeechRec;
    webkitSpeechRecognition?: new () => SpeechRec;
  }).SpeechRecognition || (window as Window & {
    webkitSpeechRecognition?: new () => SpeechRec;
  }).webkitSpeechRecognition;
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.continuous = true;
  rec.interimResults = false;
  rec.lang = "en-US";
  return rec;
}

export function useVoiceCommands(enabled: boolean) {
  const { tagNearest } = useAppState();

  useEffect(() => {
    if (!enabled) return;
    const rec = getRecognizer();
    if (!rec) return;

    rec.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      if (!last?.isFinal) return;
      const transcript = String(last[0]?.transcript || "").toLowerCase();
      if (/\b(park|parks|green|trail)\b/.test(transcript)) {
        void tagNearest("park", "voice");
      } else if (/\b(cafe|café|coffee|coffeeshop)\b/.test(transcript)) {
        void tagNearest("cafe", "voice");
      }
    };

    rec.onerror = () => {
      try {
        rec.stop();
      } catch {
        /* ignore */
      }
    };

    rec.onend = () => {
      if (!enabled) return;
      try {
        rec.start();
      } catch {
        /* already started */
      }
    };

    try {
      rec.start();
    } catch {
      /* ignore */
    }

    return () => {
      rec.onend = null;
      rec.onresult = null;
      try {
        rec.stop();
      } catch {
        /* ignore */
      }
    };
  }, [enabled, tagNearest]);
}
