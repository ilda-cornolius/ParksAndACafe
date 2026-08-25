import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrophone, faPaperPlane } from '@fortawesome/free-solid-svg-icons';

        const MapSection = () => (
          <>
            <section className="relative h-[450px] w-full bg-slate-200 overflow-hidden" id="map-section">
<img alt="modern minimalist map interface with driving navigation route and local landmarks, soft green and bl" className="w-full h-full object-cover" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_8f197af2ba_1535a5990062442b.png"/>
{/* User Location Marker (Simulated) */}
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
<div className="relative">
<div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping"></div>
<div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
<FontAwesomeIcon icon={faPaperPlane} className="text-xs" />
</div>
</div>
</div>
{/* Floating Overlay Actions */}
<div className="absolute bottom-4 left-4 right-4 z-20">
<div className="glass-effect p-4 rounded-2xl shadow-xl flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
<FontAwesomeIcon icon={faMicrophone} className="text-blue-600" />
</div>
<div>
<p className="text-xs text-slate-500 font-medium">Listening for commands...</p>
<p className="text-sm font-semibold">"Save this cafe"</p>
</div>
</div>
<button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-bold">
                        Settings
                    </button>
</div>
</div>
</section>
          </>
        );

        export default MapSection;
