import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export function FixtureWeekWidget() {
  const [activeDay, setActiveDay] = React.useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1); 
  const [fixtures, setFixtures] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  React.useEffect(() => {
    const fetchFixtures = async () => {
      try {
        const { data } = await supabase
          .from('Fixture')
          .select(`
            *,
            homeTeam:Team!homeTeamId(*),
            awayTeam:Team!awayTeamId(*),
            competition:Competition(*)
          `)
          .limit(10);
        
        if (data) setFixtures(data);
      } catch (err) {
        console.error('Supabase fixture error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFixtures();
  }, []);

  return (
    <div className="bg-white rounded-xl border-[0.5px] border-gray-200 overflow-hidden flex flex-col h-full" id="fixtures-widget">
      <div className="bg-night-black p-4 flex items-center justify-between">
        <h2 className="text-white text-[13px] font-bold uppercase tracking-wider">This Week's Fixtures</h2>
        <div className="flex gap-2">
          <button className="text-white/60 hover:text-white transition-colors">
             <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="text-white/60 hover:text-white transition-colors">
             <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Day Strip */}
      <div className="flex bg-off-white border-b border-gray-200 p-2 gap-1 overflow-x-auto no-scrollbar">
        {days.map((day, idx) => (
          <div 
            key={day}
            onClick={() => setActiveDay(idx)}
            className={cn(
              "flex-1 flex flex-col items-center p-1 rounded-md cursor-pointer min-w-[40px] transition-all",
              activeDay === idx ? "bg-pearl-red text-white" : "hover:bg-gray-200 text-night-black"
            )}
          >
            <span className={cn("text-[9px] font-bold uppercase", activeDay === idx ? "opacity-80" : "text-muted-grey")}>{day}</span>
            <span className={cn("text-[12px]", activeDay === idx ? "font-bold" : "font-medium")}>{28 + idx}</span>
          </div>
        ))}
      </div>

      {/* Fixture Rows */}
      <div className="p-4 space-y-4 overflow-y-auto">
        {fixtures.length > 0 ? (
          fixtures.map((fixture, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-3 last:border-0 hover:bg-off-white transition-colors">
              <span className="text-[10px] font-bold text-muted-grey uppercase mb-2 block">
                {fixture.competition.name} · {new Date(fixture.kickoffTime).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
              </span>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-night-black truncate max-w-[100px]">{fixture.homeTeam.name}</span>
                <div className="bg-pearl-red/5 border border-pearl-red/20 text-pearl-red text-[10px] font-bold px-2 py-0.5 rounded uppercase">VS</div>
                <span className="text-[13px] font-medium text-night-black truncate max-w-[100px] text-right">{fixture.awayTeam.name}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-10 text-center text-muted-grey italic text-[11px]">
            No matches scheduled for this day.
          </div>
        )}
      </div>

      {/* Results section */}
      <div className="mt-auto bg-off-white p-4 border-t border-gray-200">
         <div className="flex justify-between items-center mb-3">
           <h3 className="text-[11px] font-bold uppercase tracking-wide">Recent Results</h3>
           <Link to="/results" className="text-pearl-red text-[11px] font-bold hover:underline">View All</Link>
         </div>
         <div className="space-y-2">
            <div className="flex items-center justify-between bg-white px-3 py-2 rounded border-[0.5px] border-gray-200 shadow-sm">
              <span className="text-[12px] font-medium">Lira FC</span>
              <span className="text-[12px] font-bold text-pearl-red">2 - 1</span>
              <span className="text-[12px] font-medium">Gulu Utd</span>
            </div>
         </div>
      </div>
    </div>
  );
}
