import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle as faGoogleBrands } from "@fortawesome/free-brands-svg-icons";

export default function UserProfileBanner() {
  return (
    <div
      className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-4 mb-8 text-white shadow-lg shadow-blue-200"
      id="section-1"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl backdrop-blur-md">
          <FontAwesomeIcon icon={faGoogleBrands} />
        </div>
        <div>
          <h3 className="font-bold text-sm">Google Maps Sync Active</h3>
          <p className="text-xs text-blue-100 opacity-90">
            Tags open in Google Maps so you can save them to your Parks &amp; Cafe list.
          </p>
        </div>
      </div>
    </div>
  );
}
