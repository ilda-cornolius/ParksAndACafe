import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowUp } from "@fortawesome/free-solid-svg-icons";
import CafesListSection from "@/components/lists/CafesListSection";
import ParksListSection from "@/components/lists/ParksListSection";
import UserProfileBanner from "@/components/lists/UserProfileBanner";
import { useAppState } from "@/context/AppState";

type Tab = "all" | "parks" | "cafes";

export default function Lists() {
  const { places, removePlace } = useAppState();
  const [tab, setTab] = useState<Tab>("all");

  const parks = useMemo(() => places.filter((place) => place.kind === "park"), [places]);
  const cafes = useMemo(() => places.filter((place) => place.kind === "cafe"), [places]);

  return (
    <div>
      <header className="bg-white px-6 pt-12 pb-6 border-b border-slate-100" id="header">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Saved Places</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
            <FontAwesomeIcon icon={faCloudArrowUp} />
            Synced
          </div>
        </div>
        <div className="flex gap-4 border-b border-slate-100">
          {(
            [
              ["all", "All Items"],
              ["parks", "Parks"],
              ["cafes", "Cafes"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pb-3 border-b-2 font-bold text-sm ${
                tab === id ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400"
              }`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <main className="px-6 py-6 pb-32">
        <UserProfileBanner />
        {(tab === "all" || tab === "parks") && (
          <ParksListSection parks={parks} onRemove={removePlace} />
        )}
        {(tab === "all" || tab === "cafes") && <CafesListSection cafes={cafes} />}
      </main>
    </div>
  );
}
