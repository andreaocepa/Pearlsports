import { Link } from 'react-router-dom';
import { cn, formatDate } from '@/lib/utils';

interface HeroCardProps {
  article: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImageUrl?: string;
    sport: { name: string; slug: string };
    author: { name: string };
    publishedAt: string;
  };
}

export function HeroCard({ article }: HeroCardProps) {
  return (
    <Link 
      to={`/${article.sport.slug}/${article.slug}`} 
      className="relative block w-full bg-night-black rounded-xl overflow-hidden h-[340px] flex shrink-0 group border border-white/5"
      id={`hero-article-${article.id}`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-pearl-red z-20" />
      <div className="flex-1 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10">
        <span className="bg-pearl-red text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 self-start mb-4">
          {article.sport.name} · Article
        </span>
        <h1 className="text-[26px] font-medium leading-tight text-white max-w-2xl mb-3 group-hover:text-pearl-red transition-colors">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-wider text-muted-grey">
          <span>By {article.author.name}</span>
          <span className="w-1 h-1 rounded-full bg-muted-grey"></span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>
      </div>
      <div className="w-1/3 bg-soft-black flex items-center justify-center border-l border-white/10 relative overflow-hidden hidden md:flex">
        {article.coverImageUrl ? (
          <img 
            src={article.coverImageUrl} 
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
          />
        ) : (
          <div className="absolute inset-0 bg-soft-black" />
        )}
      </div>
    </Link>
  );
}
