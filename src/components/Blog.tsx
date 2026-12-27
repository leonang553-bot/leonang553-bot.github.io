import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
  const { theme } = useTheme();
  
  return (
    <main className="pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="mb-8 text-4xl font-bold">Blog</h1>
        
        {blogPosts.length > 0 ? (
          <div className="space-y-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="block group"
              >
                <article className={`rounded-xl p-6 transition-all duration-200 border ${
                  theme === 'dark'
                    ? 'border-[#3A3F4B] hover:border-[#60A5FA]'
                    : 'border-gray-300 hover:border-[#60A5FA]'
                }`}>
                  <h2 className="mb-3 text-2xl sm:text-3xl font-bold group-hover:text-[#60A5FA] transition-colors">
                    {post.title}
                  </h2>
                  <p className={`text-sm mb-3 ${
                    theme === 'dark' ? 'text-[#9CA3AF]' : 'text-gray-500'
                  }`}>{post.date}</p>
                  <p className={`leading-relaxed ${
                    theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-700'
                  }`}>
                    {post.excerpt}
                  </p>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className={`rounded-2xl p-12 text-center transition-all duration-300 hover:shadow-lg ${
            theme === 'dark' ? 'bg-[#252A34]' : 'bg-gray-100'
          }`}>
            <FileText className="w-16 h-16 mx-auto mb-6 text-[#60A5FA]" />
            <p className={`max-w-2xl mx-auto leading-relaxed ${
              theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-700'
            }`}>
              Blog posts coming soon! I'll write about economic history, demography, media & fertility, 
              and practical notes from finance/consulting work.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}