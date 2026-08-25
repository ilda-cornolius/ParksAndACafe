import { NavLink } from "react-router-dom";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type DriveHeaderProps = {
  syncing?: boolean;
};

export default function DriveHeader({ syncing = true }: DriveHeaderProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass-effect flex justify-between items-center border-b border-slate-100"
      id="header"
    >
      <NavLink to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
          <FontAwesomeIcon icon={faLocationDot} />
        </div>
        <h1 className="font-bold text-lg tracking-tight">Parks &amp; Cafe</h1>
      </NavLink>
      <div className="flex items-center gap-3">
        <span
          className={`flex h-2 w-2 rounded-full ${syncing ? "bg-green-500 animate-pulse" : "bg-slate-300"}`}
        />
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {syncing ? "Syncing with Maps" : "Maps paused"}
        </span>
      </div>
    </header>
  );
}
