import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { blogPosts } from '../data/blogPosts';
import PostBody from './PostBody';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className={`inline-flex items-center gap-2 hover:text-[#60A5FA] transition-colors mb-8 ${
              theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-900'
            }`}
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
          <h1>Post not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/blog"
          className={`inline-flex items-center gap-2 hover:text-[#60A5FA] transition-colors mb-8 ${
            theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-900'
          }`}
        >
          <ArrowLeft size={20} />
          Back to Blog
        </Link>
        
        <article className={`rounded-xl p-5 sm:p-8 border ${
          theme === 'dark' ? 'border-[#3A3F4B]' : 'border-gray-300'
        }`}>
          <h1 className="mb-4 text-3xl sm:text-4xl font-bold">{post.title}</h1>
          <p className={`text-sm mb-8 ${
            theme === 'dark' ? 'text-[#9CA3AF]' : 'text-gray-500'
          }`}>
            {post.date}
            {post.about && <span className="block mt-1">{post.about}</span>}
          </p>

          <PostBody content={post.content} />
        </article>
      </div>
    </main>
  );
}