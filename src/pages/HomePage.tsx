import React from 'react';
import { cn } from '@/lib/utils';
import { HeroCard } from '@/components/article/HeroCard';
import { ArticleCard } from '@/components/article/ArticleCard';
import { FixtureWeekWidget } from '@/components/fixtures/FixtureWeekWidget';
import { supabase } from '@/lib/supabase';

export function HomePage() {
  const [featured, setFeatured] = React.useState<any>(null);
  const [articles, setArticles] = React.useState<any[]>([]);
  const [sports, setSports] = React.useState<any[]>([]);
  const [activeSport, setActiveSport] = React.useState('all');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch sports
        const { data: sportsData } = await supabase
          .from('Sport')
          .select('*')
          .order('order', { ascending: true });
        
        if (sportsData) setSports(sportsData);

        // Fetch articles
        const { data: articlesData } = await supabase
          .from('Article')
          .select(`
            *,
            sport:Sport(*),
            author:User(name, avatarUrl)
          `)
          .eq('status', 'PUBLISHED')
          .order('publishedAt', { ascending: false })
          .limit(10);

        if (articlesData && articlesData.length > 0) {
          setFeatured(articlesData.find(a => a.isFeatured) || articlesData[0]);
          setArticles(articlesData);
        }
      } catch (err) {
        console.error('Supabase fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredArticles = activeSport === 'all' 
    ? articles 
    : articles.filter(a => a.sport.slug === activeSport);

  if (loading) return <div className="p-8 text-center uppercase text-xs tracking-widest animate-pulse">Loading Sports Media...</div>;

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      {featured && <HeroCard article={featured} />}

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            {/* Sport Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              <button 
                onClick={() => setActiveSport('all')}
                className={cn(
                  "px-4 py-2 rounded-lg text-[13px] font-medium transition-colors",
                  activeSport === 'all' ? "bg-pearl-red text-white" : "bg-white border border-gray-200 text-night-black hover:bg-off-white"
                )}
              >
                All Sports
              </button>
              {sports.map(sport => (
                <button 
                  key={sport.id}
                  onClick={() => setActiveSport(sport.slug)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap",
                    activeSport === sport.slug ? (sport.slug === 'football' ? 'bg-pearl-red text-white' : 'bg-night-black text-white') : 'bg-white border border-gray-200 text-night-black hover:bg-off-white'
                  )}
                >
                  {sport.name}
                </button>
              ))}
            </div>

            {/* Article Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredArticles.length > 0 ? (
                filteredArticles.map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-muted-grey text-sm italic bg-white rounded-xl border border-dashed border-gray-300">
                  No recent news for this category.
                </div>
              )}
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <FixtureWeekWidget />
          </aside>
        </div>
      </div>
    </div>
  );
}
