import { Link } from 'react-router-dom';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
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

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link 
      to={`/${article.sport.slug}/${article.slug}`} 
      className="bg-white rounded-xl border-[0.5px] border-gray-200 p-4 flex flex-col group transition-all hover:border-pearl-red/30"
      id={`article-card-${article.id}`}
    >
      <div className="relative aspect-[16/9] bg-soft-black rounded-lg mb-3 overflow-hidden">
        {article.coverImageUrl ? (
          <img 
            src={article.coverImageUrl} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
             <span className="text-white/10 text-4xl">P</span>
          </div>
        )}
        <span className="absolute bottom-2 left-2 bg-pearl-red text-white text-[10px] font-bold uppercase px-2 py-0.5">
          {article.sport.name}
        </span>
      </div>
      
      <h3 className="text-[15px] font-medium leading-snug mb-2 group-hover:text-pearl-red transition-colors flex-grow">
        {article.title}
      </h3>
      
      <div className="mt-auto flex items-center justify-between text-[11px] text-muted-grey font-medium uppercase tracking-wider">
        <span>{article.author.name}</span>
        <span>{formatDate(article.publishedAt)}</span>
      </div>
    </Link>
  );
}
