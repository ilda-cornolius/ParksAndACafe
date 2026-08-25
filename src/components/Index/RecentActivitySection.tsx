import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faMugHot, faTree } from '@fortawesome/free-solid-svg-icons';

        const RecentActivitySection = () => (
          <>
            <section className="mt-8 px-6" id="recent-activity">
<div className="flex items-center justify-between mb-4">
<h2 className="font-bold text-slate-800">Saved Today</h2>
<button className="text-blue-600 text-sm font-semibold">View on Map</button>
</div>
<div className="space-y-4">
{/* Activity Item 1 */}
<div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
<div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
<FontAwesomeIcon icon={faMugHot} />
</div>
<div className="flex-1">
<h3 className="font-bold text-sm">Morning Dew Coffee</h3>
<p className="text-xs text-slate-500">Saved 12 mins ago • 1.2 mi away</p>
</div>
<button className="text-slate-400 hover:text-blue-600">
<FontAwesomeIcon icon={faChevronRight} />
</button>
</div>
{/* Activity Item 2 */}
<div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
<div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
<FontAwesomeIcon icon={faTree} />
</div>
<div className="flex-1">
<h3 className="font-bold text-sm">Riverside Nature Park</h3>
<p className="text-xs text-slate-500">Saved 45 mins ago • 4.8 mi away</p>
</div>
<button className="text-slate-400 hover:text-blue-600">
<FontAwesomeIcon icon={faChevronRight} />
</button>
</div>
</div>
</section>
          </>
        );

        export default RecentActivitySection;
