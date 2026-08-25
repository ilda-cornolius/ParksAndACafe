import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "@/components/layout/BottomNav";
import ScanSheet from "@/components/drive/ScanSheet";
import { useAppState } from "@/context/AppState";
import { useVoiceCommands } from "@/hooks/useVoiceCommands";
import { toast } from "sonner";

export default function AppShell() {
  const location = useLocation();
  const { scanStatus } = useAppState();
  const [listening, setListening] = useState(false);
  useVoiceCommands(listening);

  const hideNav = location.pathname === "/widget";
  const busy = scanStatus === "locating" || scanStatus === "scanning";

  const toggleMic = () => {
    const SpeechRecognitionCtor =
      (window as Window & { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as Window & { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      toast.error("Voice commands need Safari or Chrome on this device.");
      return;
    }
    setListening((value) => !value);
    if (!listening) {
      toast("Listening. Say “save this park” or “save this cafe”.");
    }
  };

  return (
    <div className="app-shell antialiased text-slate-900 min-h-screen bg-slate-50">
      <Outlet context={{ listening, busy }} />
      {!hideNav && <BottomNav onMic={toggleMic} listening={listening} />}
      <ScanSheet />
    </div>
  );
}
