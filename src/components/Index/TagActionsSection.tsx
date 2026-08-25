import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMugHot, faTree } from '@fortawesome/free-solid-svg-icons';

        const TagActionsSection = () => (
          <>
            <section className="px-6 -mt-8 relative z-30 grid grid-cols-2 gap-4" id="tag-actions">
<button className="group bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all">
<div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-green-600 group-hover:text-white transition-colors">
<FontAwesomeIcon icon={faTree} />
</div>
<span className="font-bold text-slate-700">Tag Park</span>
<span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Tap to Save</span>
</button>
<button className="group bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all">
<div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
<FontAwesomeIcon icon={faMugHot} />
</div>
<span className="font-bold text-slate-700">Tag Cafe</span>
<span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Tap to Save</span>
</button>
</section>
          </>
        );

        export default TagActionsSection;
