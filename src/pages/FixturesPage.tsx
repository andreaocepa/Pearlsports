import React from 'react';
import { supabase } from '@/lib/supabase';
import { formatDate } from '@/lib/utils';
import { MapPin, Clock } from 'lucide-react';

export function FixturesPage() {
  const [fixtures, setFixtures] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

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
          .order('kickoffTime', { ascending: true });
        
        if (data) setFixtures(data);
      } catch (err) {
        console.error('Supabase fixtures page error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFixtures();
  }, []);

  if (loading) return <div className="p-20 text-center animate-pulse uppercase text-xs tracking-widest">Loading Schedule...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Fixtures & Schedule</h1>
        <p className="text-muted-grey uppercase text-[10px] font-bold tracking-[0.2em]">Northern Uganda's Upcoming Games</p>
      </div>

      <div className="space-y-8">
        {fixtures.length > 0 ? (
          fixtures.map((fixture) => (
            <div 
              key={fixture.id} 
              className="bg-white border border-off-white rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8 hover:border-pearl-red/30 transition-all duration-300"
            >
              <div className="flex-1 flex flex-col items-center md:items-end text-center md:text-right space-y-2">
                <div className="w-16 h-16 bg-off-white rounded-full flex items-center justify-center text-muted-grey">
                  {fixture.homeTeam.logoUrl ? <img src={fixture.homeTeam.logoUrl} alt="" /> : fixture.homeTeam.name[0]}
                </div>
                <h3 className="font-bold text-lg">{fixture.homeTeam.name}</h3>
                <span className="text-[10px] text-muted-grey uppercase font-bold tracking-wider">Home</span>
              </div>

              <div className="flex flex-col items-center space-y-4">
                <div className="bg-pearl-red/5 px-4 py-2 rounded-lg border border-pearl-red/20 flex flex-col items-center">
                  <span className="text-pearl-red font-black text-2xl tracking-tighter italic">VS</span>
                </div>
                <div className="flex flex-col items-center space-y-1">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-night-black">
                    <Clock className="w-3.5 h-3.5 text-pearl-red" />
                    <span>{new Date(fixture.kickoffTime).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[10px] font-medium text-muted-grey">
                    <MapPin className="w-3 h-3" />
                    <span>{fixture.venue}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-2">
                <div className="w-16 h-16 bg-off-white rounded-full flex items-center justify-center text-muted-grey">
                   {fixture.awayTeam.logoUrl ? <img src={fixture.awayTeam.logoUrl} alt="" /> : fixture.awayTeam.name[0]}
                </div>
                <h3 className="font-bold text-lg">{fixture.awayTeam.name}</h3>
                <span className="text-[10px] text-muted-grey uppercase font-bold tracking-wider">Away</span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center text-muted-grey italic">No upcoming fixtures scheduled.</div>
        )}
      </div>
    </div>
  );
}
