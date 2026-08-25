import { NavLink } from "react-router-dom";
import {
  faCompass,
  faListUl,
  faMicrophone,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type BottomNavProps = {
  onMic: () => void;
  listening?: boolean;
};

export default function BottomNav({ onMic, listening }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-50"
      id="footer"
    >
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? "text-blue-600" : "text-slate-400"}`
        }
      >
        <FontAwesomeIcon icon={faCompass} className="text-xl" />
        <span className="text-[10px] font-bold">Drive</span>
      </NavLink>
      <NavLink
        to="/lists"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? "text-blue-600" : "text-slate-400"}`
        }
      >
        <FontAwesomeIcon icon={faListUl} className="text-xl" />
        <span className="text-[10px] font-bold">My Lists</span>
      </NavLink>
      <div className="relative -top-8">
        <button
          type="button"
          onClick={onMic}
          className={`w-14 h-14 text-white rounded-full shadow-lg shadow-blue-200 border-4 border-white flex items-center justify-center text-xl ${
            listening ? "bg-red-500 animate-pulse" : "bg-blue-600"
          }`}
          aria-label={listening ? "Stop voice commands" : "Start voice commands"}
        >
          <FontAwesomeIcon icon={faMicrophone} />
        </button>
      </div>
      <NavLink
        to="/explore"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? "text-blue-600" : "text-slate-400"}`
        }
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} className="text-xl" />
        <span className="text-[10px] font-bold">Explore</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? "text-blue-600" : "text-slate-400"}`
        }
      >
        <div
          className={`w-6 h-6 rounded-full overflow-hidden border-2 ${
            /* NavLink doesn't pass isActive here easily for the image */ "border-transparent"
          }`}
        >
          <img
            alt="Profile"
            className="w-full h-full object-cover"
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"
          />
        </div>
        <span className="text-[10px] font-bold">Profile</span>
      </NavLink>
    </nav>
  );
}
