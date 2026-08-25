import { createRoot } from "react-dom/client";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";
import { Switch } from "@/components/ui/switch";
import PipPanel from "@/components/widget/PipPanel";
import { useAppState } from "@/context/AppState";
import { usePipWidget } from "@/hooks/usePipWidget";
import { placesToKml } from "@/lib/maps";
import { toast } from "sonner";

export default function Profile() {
  const navigate = useNavigate();
  const { coords, locationError, places, settings, updateSettings, tagNearest, refreshLocation } =
    useAppState();
  const pip = usePipWidget();

  const exportKml = () => {
    const blob = new Blob([placesToKml(places)], {
      type: "application/vnd.google-earth.kml+xml",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "parks-and-cafe.kml";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Exported KML. Import it in Google My Maps if you want a shared list.");
  };

  const floatWidget = async () => {
    try {
      await pip.launch((doc) => {
        const mount = doc.createElement("div");
        doc.body.appendChild(mount);
        createRoot(mount).render(
          <PipPanel onTag={(kind) => void tagNearest(kind, "widget")} />
        );
      });
      window.open("https://maps.google.com/", "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not open the floating widget.");
      navigate("/widget");
    }
  };

  return (
    <div>
      <header className="bg-white px-6 pt-12 pb-6 border-b border-slate-100">
        <h1 className="text-2xl font-extrabold tracking-tight">Profile</h1>
        <p className="text-sm text-slate-500 mt-1">Maps overlay, saving, and location.</p>
      </header>
      <main className="px-6 py-6 pb-32 space-y-6">
        <section className="bg-white rounded-2xl border border-slate-100 p-4">
          <div className="flex items-center gap-3 mb-4">
            <img
              alt=""
              className="w-12 h-12 rounded-full object-cover"
              src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"
            />
            <div>
              <p className="font-bold">Parks &amp; Cafe</p>
              <p className="text-xs text-slate-500">
                {coords
                  ? `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`
                  : locationError || "Location off"}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="text-sm font-bold text-blue-600"
            onClick={() => void refreshLocation()}
          >
            Refresh location
          </button>
        </section>

        <section className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
          <SettingRow
            title="Float widget on the map"
            description="Park and Cafe buttons sit on top of Google Maps while you drive."
            checked={settings.overlayOnMap}
            onCheckedChange={(checked) => updateSettings({ overlayOnMap: checked })}
          />
          <SettingRow
            title="Open Google Maps on save"
            description="Jumps to the place so you can tap Save in Google Maps."
            checked={settings.autoOpenMaps}
            onCheckedChange={(checked) => updateSettings({ autoOpenMaps: checked })}
          />
          <SettingRow
            title="Confirm before saving"
            description="Pick from nearby matches instead of auto-saving the closest one."
            checked={settings.confirmBeforeSave}
            onCheckedChange={(checked) => updateSettings({ confirmBeforeSave: checked })}
          />
        </section>

        <button
          type="button"
          onClick={() => void floatWidget()}
          className="w-full rounded-2xl bg-blue-600 text-white py-3.5 text-sm font-bold"
        >
          Float widget over Google Maps
        </button>
        <button
          type="button"
          onClick={() => navigate("/widget")}
          className="w-full rounded-2xl bg-white border border-slate-200 py-3.5 text-sm font-bold text-slate-800"
        >
          Open compact widget
        </button>
        <button
          type="button"
          onClick={exportKml}
          className="w-full rounded-2xl bg-white border border-slate-200 py-3.5 text-sm font-bold text-slate-800 flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faCloudArrowDown} />
          Export saved places (KML)
        </button>
        <p className="text-xs text-slate-400 leading-relaxed">
          Google does not let other apps draw on top of the native Maps app on iPhone. On desktop
          and Android Chrome, the floating widget uses a picture-in-picture window that stays over
          Google Maps.
        </p>
      </main>
    </div>
  );
}

function SettingRow({
  title,
  description,
  checked,
  onCheckedChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-3 p-4 cursor-pointer">
      <div className="flex-1">
        <p className="font-bold text-sm">{title}</p>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-blue-600 mt-0.5"
      />
    </label>
  );
}
