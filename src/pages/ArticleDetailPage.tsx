import React from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { formatDate } from '@/lib/utils';
import { Share2, Clock, User } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchArticle = async () => {
      try {
        const { data } = await supabase
          .from('Article')
          .select(`
            *,
            sport:Sport(*),
            author:User(name, avatarUrl)
          `)
          .eq('slug', slug)
          .single();
        
        if (data) setArticle(data);
      } catch (err) {
        console.error('Supabase article detail error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  if (loading) return <div className="p-20 text-center animate-pulse uppercase text-xs tracking-widest">Loading Article...</div>;
  if (!article) return <div className="p-20 text-center text-muted-grey">Article not found.</div>;

  return (
    <article className="pb-20" id={`article-${article.id}`}>
      {/* Cover Image */}
      <div className="w-full aspect-[21/9] bg-soft-black relative">
        {article.coverImageUrl && (
          <img 
            src={article.coverImageUrl} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-32 relative z-10">
        <div className="bg-white p-8 md:p-12 shadow-xl border border-off-white rounded-lg space-y-6">
          <div className="flex items-center space-x-3">
            <span className="bg-pearl-red text-white text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1">
              {article.sport.name}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-off-white text-[11px] font-medium uppercase tracking-wider text-muted-grey">
            <div className="flex items-center space-x-2">
              <User className="w-3.5 h-3.5" />
              <span>By {article.author.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>

          <div className="markdown-body">
            <p className="text-lg md:text-xl font-medium text-night-black italic border-l-4 border-pearl-red pl-6 py-2 my-8">
              {article.excerpt}
            </p>
            {/* Real Tiptap renderer would go here, using excerpt for now as body placeholder */}
            <div className="prose max-w-none text-night-black leading-relaxed space-y-4">
              <p>Northern Uganda's sports scene is witnessing an unprecedented surge in talent and community engagement. From the bustling streets of Lira to the scenic landscapes of Gulu, football has become more than just a game; it is a unifying force for the region.</p>
              <p>Local fans are turning out in thousands to support their hometown teams, creating an atmosphere that rivals major leagues. The development of grassroots infrastructure is also on the rise, promising a bright future for the next generation of athletes.</p>
            </div>
          </div>

          {/* Share Bar */}
          <div className="pt-10 border-t border-off-white flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-grey">Share this story:</span>
              <button 
                onClick={() => window.open(`https://wa.me/?text=Check this out on Pearlsport: ${article.title} ${window.location.href}`)}
                className="bg-[#25D366] text-white p-2 rounded-full hover:bg-opacity-90 transition-colors"
                id="share-whatsapp"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button 
                onClick={copyLink}
                className="bg-night-black text-white p-2 rounded-full hover:bg-pearl-red transition-colors"
                id="share-copy"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
