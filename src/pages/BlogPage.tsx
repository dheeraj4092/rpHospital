import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IconArticle, IconArrowRight, IconClockHour4 } from '@tabler/icons-react';
import PageHero from '../components/PageHero';
import PageNavigation from '../components/PageNavigation';
import Seo from '../components/ui/Seo';
import { blogPosts, formatBlogDate } from '../data/blogs';
import { breadcrumbJsonLd, buildPageMeta, getCanonicalUrl } from '../lib/seo';

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <>
      <Seo
        {...buildPageMeta('/blog')}
        structuredData={[
          breadcrumbJsonLd([
            { label: 'Home', path: '/' },
            { label: 'Health Blog', path: '/blog' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'RP Super Speciality Hospital Health Blog',
            url: getCanonicalUrl('/blog'),
            blogPost: posts.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              url: getCanonicalUrl(`/blog/${post.slug}`),
              datePublished: post.publishedAt,
            })),
          },
        ]}
      />
      <PageHero
        title="Health Blog"
        subtitle="Practical guides on symptoms, tests and treatment for patients and families in Nizamabad."
        tag="Patient Education"
        icon={IconArticle}
        iconColor="#0EA5E9"
        accentColor="#0EA5E9"
        breadcrumb={[{ label: 'Blog' }]}
      />

      <section className="bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-12 sm:py-16 md:py-20 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col h-full overflow-hidden rounded-2xl no-underline transition-shadow hover:shadow-[0_12px_32px_rgba(26,36,114,0.12)]"
                  style={{ border: '1px solid #E5E9FF', backgroundColor: '#FAFBFF' }}
                >
                  {post.image && (
                    <img
                      src={post.image.src}
                      alt=""
                      width={post.image.width}
                      height={post.image.height}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span
                        className="text-[11px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-inter)', color: '#0369A1', backgroundColor: '#E0F2FE' }}
                      >
                        {post.category}
                      </span>
                      <span
                        className="flex items-center gap-1 text-[12px] font-medium"
                        style={{ fontFamily: 'var(--font-inter)', color: 'var(--color-text-muted)' }}
                      >
                        <IconClockHour4 size={14} />
                        {post.readMinutes} min read
                      </span>
                    </div>
                    <h2
                      className="text-[19px] sm:text-[22px] font-extrabold leading-[1.3] mb-3 transition-colors group-hover:text-[#F7941D]"
                      style={{ fontFamily: 'var(--font-manrope)', color: 'var(--color-brand-navy)' }}
                    >
                      {post.title}
                    </h2>
                    <p
                      className="text-[14px] sm:text-[15px] font-medium leading-[1.7] mb-6 flex-1"
                      style={{ fontFamily: 'var(--font-manrope)', color: 'var(--color-text-muted)' }}
                    >
                      {post.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[12px] font-semibold"
                        style={{ fontFamily: 'var(--font-inter)', color: 'var(--color-text-muted)' }}
                      >
                        {formatBlogDate(post.publishedAt)}
                      </span>
                      <span
                        className="flex items-center gap-1 text-[14px] font-bold"
                        style={{ fontFamily: 'var(--font-manrope)', color: 'var(--color-brand-orange)' }}
                      >
                        Read article
                        <IconArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageNavigation />
    </>
  );
}
