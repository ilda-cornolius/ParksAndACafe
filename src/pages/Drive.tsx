import { createRoot } from "react-dom/client";
import { useNavigate, useOutletContext } from "react-router-dom";
import DriveHeader from "@/components/layout/DriveHeader";
import MapSection from "@/components/drive/MapSection";
import MapsOverlayWidget from "@/components/drive/MapsOverlayWidget";
import RecentActivitySection from "@/components/drive/RecentActivitySection";
import TagButtons from "@/components/drive/TagButtons";
import PipPanel from "@/components/widget/PipPanel";
import { useAppState } from "@/context/AppState";
import { usePipWidget } from "@/hooks/usePipWidget";
import { toast } from "sonner";
import type { PlaceKind } from "@/types";

type ShellContext = {
  listening: boolean;
  busy: boolean;
};

export default function Drive() {
  const navigate = useNavigate();
  const { listening, busy } = useOutletContext<ShellContext>();
  const { coords, locationError, places, settings, tagNearest } = useAppState();
  const pip = usePipWidget();

  const onTag = (kind: PlaceKind) => {
    void tagNearest(kind, "drive");
  };

  const floatOverMaps = async () => {
    try {
      await pip.launch((doc) => {
        const mount = doc.createElement("div");
        doc.body.appendChild(mount);
        createRoot(mount).render(
          <PipPanel onTag={(kind) => void tagNearest(kind, "widget")} />
        );
      });
      window.open("https://maps.google.com/", "_blank", "noopener,noreferrer");
      toast.success("Widget floating. Google Maps opened underneath.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not pop out the widget. Open the Widget tab instead."
      );
      navigate("/widget");
    }
  };

  return (
    <div>
      <DriveHeader syncing={Boolean(coords) && !locationError} />
      <main className="pt-16 pb-32">
        <MapSection
          coords={coords}
          listening={listening}
          onOpenSettings={() => navigate("/profile")}
          overlay={
            settings.overlayOnMap ? (
              <MapsOverlayWidget onTag={onTag} busy={busy} />
            ) : null
          }
        />
        {locationError && (
          <p className="px-6 pt-4 text-sm text-amber-700">{locationError}</p>
        )}
        <section className="px-6 -mt-8 relative z-30" id="tag-actions">
          <TagButtons onTag={onTag} busy={busy} />
        </section>
        <div className="px-6 mt-4">
          <button
            type="button"
            onClick={() => void floatOverMaps()}
            className="w-full rounded-2xl bg-slate-900 text-white py-3 text-sm font-bold"
          >
            Float widget over Google Maps
          </button>
        </div>
        <RecentActivitySection places={places} />
      </main>
    </div>
  );
}
