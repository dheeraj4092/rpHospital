import { Link, Navigate, useParams } from 'react-router-dom';
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconArticle,
  IconCalendar,
  IconClockHour4,
  IconInfoCircle,
  IconPhone,
} from '@tabler/icons-react';
import PageHero from '../components/PageHero';
import PageNavigation from '../components/PageNavigation';
import Seo from '../components/ui/Seo';
import { formatBlogDate, getBlogPostBySlug } from '../data/blogs';
import type { BlogBlock } from '../data/blogs';
import { doctors } from '../data/doctors';
import { hospitalInfo } from '../data/hospital';
import { breadcrumbJsonLd, getCanonicalUrl } from '../lib/seo';

const textStyle = { fontFamily: 'var(--font-manrope)', color: 'var(--color-text-muted)' };
const navyStyle = { fontFamily: 'var(--font-manrope)', color: 'var(--color-brand-navy)' };

function renderInline(text: string) {
  // Bold text between ** **
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} style={{ color: 'var(--color-brand-navy)', fontWeight: 700 }}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

function renderBlock(block: BlogBlock, idx: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="text-[15px] sm:text-[16px] font-medium leading-[1.8]" style={textStyle}>
          {renderInline(block.text)}
        </p>
      );
    case 'subheading':
      return (
        <h3 key={idx} className="text-[16px] sm:text-[17px] font-bold pt-2" style={navyStyle}>
          {block.text}
        </h3>
      );
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          key={idx}
          className={`${block.ordered ? 'list-decimal' : 'list-disc'} pl-6 space-y-2 marker:text-[#F7941D]`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="text-[15px] sm:text-[16px] font-medium leading-[1.7] pl-1" style={textStyle}>
              {renderInline(item)}
            </li>
          ))}
        </ListTag>
      );
    }
    case 'table':
      return (
        <div key={idx} className="overflow-x-auto rounded-xl" style={{ border: '1px solid #E5E9FF' }}>
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr style={{ backgroundColor: 'var(--color-brand-navy)' }}>
                {block.headers.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-[13px] sm:text-[14px] font-bold text-white"
                    style={{ fontFamily: 'var(--font-manrope)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} style={{ backgroundColor: r % 2 ? '#FAFBFF' : '#FFFFFF' }}>
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`px-4 py-3 text-[13px] sm:text-[14px] leading-[1.6] align-top ${c === 0 ? 'font-bold' : 'font-medium'}`}
                      style={{
                        ...(c === 0 ? navyStyle : textStyle),
                        borderTop: '1px solid #E5E9FF',
                      }}
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout': {
      const isWarning = block.tone === 'warning';
      const Icon = isWarning ? IconAlertTriangle : IconInfoCircle;
      const accent = isWarning ? '#DC2626' : '#0EA5E9';
      return (
        <div
          key={idx}
          className="flex gap-3 rounded-xl p-4 sm:p-5"
          style={{
            backgroundColor: isWarning ? '#FEF2F2' : '#F0F9FF',
            border: `1px solid ${isWarning ? '#FECACA' : '#BAE6FD'}`,
          }}
        >
          <Icon size={22} color={accent} className="shrink-0 mt-0.5" />
          <div>
            {block.title && (
              <p className="text-[15px] font-bold mb-1" style={navyStyle}>
                {block.title}
              </p>
            )}
            <p className="text-[14px] sm:text-[15px] font-medium leading-[1.7]" style={textStyle}>
              {renderInline(block.text)}
            </p>
          </div>
        </div>
      );
    }
  }
}

export default function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) return <Navigate to="/blog" replace />;

  const doctor = doctors.find((d) => d.id === post.doctorId);
  const path = `/blog/${post.slug}`;

  return (
    <>
      <Seo
        title={post.metaTitle}
        description={post.description}
        canonicalPath={path}
        image={post.image?.src}
        structuredData={[
          breadcrumbJsonLd([
            { label: 'Home', path: '/' },
            { label: 'Health Blog', path: '/blog' },
            { label: post.title, path },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            ...(post.image && { image: getCanonicalUrl(post.image.src) }),
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            mainEntityOfPage: getCanonicalUrl(path),
            author: { '@type': 'Organization', name: hospitalInfo.name, url: getCanonicalUrl('/') },
            publisher: { '@type': 'Organization', name: hospitalInfo.name, url: getCanonicalUrl('/') },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ]}
      />
      <PageHero
        title={post.title}
        subtitle={post.description}
        tag={post.category}
        icon={IconArticle}
        iconColor="#0EA5E9"
        accentColor="#0EA5E9"
        breadcrumb={[{ label: 'Blog', path: '/blog' }, { label: post.category }]}
      />

      <article className="bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-12 sm:py-16 md:py-20 max-w-[900px] mx-auto">
          {/* Meta */}
          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold mb-10 pb-6 border-b"
            style={{ fontFamily: 'var(--font-inter)', color: 'var(--color-text-muted)', borderColor: '#E5E9FF' }}
          >
            <span className="flex items-center gap-1.5">
              <IconCalendar size={15} />
              {formatBlogDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <IconClockHour4 size={15} />
              {post.readMinutes} min read
            </span>
          </div>

          {post.image && (
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              className="mb-8 h-auto w-full rounded-2xl"
            />
          )}

          {/* Intro */}
          <div className="space-y-4 mb-8">
            {post.intro.map((p, i) => (
              <p key={i} className="text-[16px] sm:text-[17px] font-medium leading-[1.8]" style={textStyle}>
                {p}
              </p>
            ))}
          </div>

          {/* Quick answer */}
          <div className="rounded-2xl p-5 sm:p-6 mb-12" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}>
            <p
              className="text-[12px] font-bold uppercase tracking-[0.12em] mb-2"
              style={{ fontFamily: 'var(--font-inter)', color: '#C2410C' }}
            >
              Quick answer
            </p>
            <p className="text-[15px] sm:text-[16px] font-medium leading-[1.75]" style={navyStyle}>
              {post.quickAnswer}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-12">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[20px] sm:text-[24px] font-extrabold leading-[1.3] mb-4" style={navyStyle}>
                  {section.heading}
                </h2>
                <div className="space-y-4">{section.blocks.map(renderBlock)}</div>
              </section>
            ))}

            {/* Specialist */}
            {doctor && (
              <section>
                <h2 className="text-[20px] sm:text-[24px] font-extrabold leading-[1.3] mb-4" style={navyStyle}>
                  {post.category} care at RP Super Speciality Hospital
                </h2>
                <div
                  className="flex flex-col sm:flex-row gap-5 rounded-2xl p-5 sm:p-6"
                  style={{ border: '1px solid #E5E9FF', backgroundColor: '#FAFBFF' }}
                >
                  {doctor.photoUrl && (
                    <img
                      src={doctor.photoUrl}
                      alt={doctor.name}
                      loading="lazy"
                      className="w-24 h-24 rounded-2xl object-cover object-top shrink-0"
                    />
                  )}
                  <div className="space-y-2">
                    <p className="text-[18px] font-extrabold" style={navyStyle}>
                      {doctor.name}
                    </p>
                    <p className="text-[14px] font-semibold" style={{ ...textStyle, color: 'var(--color-brand-orange)' }}>
                      {doctor.qualifications.join(', ')} · {doctor.specialty}
                    </p>
                    <p className="text-[14px] sm:text-[15px] font-medium leading-[1.7]" style={textStyle}>
                      {doctor.experience}+ years of experience. Consultations: {doctor.timings}.
                    </p>
                    <p className="text-[14px] sm:text-[15px] font-medium leading-[1.7]" style={textStyle}>
                      {hospitalInfo.address}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* FAQs */}
            <section>
              <h2 className="text-[20px] sm:text-[24px] font-extrabold leading-[1.3] mb-4" style={navyStyle}>
                Frequently asked questions
              </h2>
              <div className="space-y-3">
                {post.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-xl px-5 py-4"
                    style={{ border: '1px solid #E5E9FF' }}
                  >
                    <summary
                      className="cursor-pointer list-none flex items-center justify-between gap-4 text-[15px] sm:text-[16px] font-bold"
                      style={navyStyle}
                    >
                      {faq.q}
                      <span className="text-[20px] leading-none transition-transform group-open:rotate-45" style={{ color: 'var(--color-brand-orange)' }}>
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[14px] sm:text-[15px] font-medium leading-[1.7]" style={textStyle}>
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Conclusion */}
            <section>
              <h2 className="text-[20px] sm:text-[24px] font-extrabold leading-[1.3] mb-4" style={navyStyle}>
                Conclusion
              </h2>
              <p className="text-[15px] sm:text-[16px] font-medium leading-[1.8]" style={textStyle}>
                {post.conclusion}
              </p>
            </section>

            {post.resources?.length ? (
              <section>
                <h2 className="text-[20px] sm:text-[24px] font-extrabold leading-[1.3] mb-4" style={navyStyle}>
                  Sources and further reading
                </h2>
                <ul className="list-disc pl-6 space-y-2 marker:text-[#F7941D]" style={textStyle}>
                  {post.resources.map(({ label, href }) => (
                    <li key={href} className="text-[15px] leading-[1.7] underline underline-offset-4">
                      {href.startsWith('/') ? <Link to={href}>{label}</Link> : <a href={href}>{label}</a>}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* CTA */}
            <div
              className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              style={{ background: 'linear-gradient(135deg, #0D1240 0%, var(--color-brand-navy) 100%)' }}
            >
              <div>
                <p className="text-[18px] sm:text-[20px] font-extrabold text-white mb-1" style={{ fontFamily: 'var(--font-manrope)' }}>
                  Book a consultation in Nizamabad
                </p>
                <p className="text-[14px] font-medium" style={{ fontFamily: 'var(--font-manrope)', color: 'rgba(255,255,255,0.7)' }}>
                  24/7 emergency care · {hospitalInfo.phone}
                </p>
              </div>
              <a
                href={`tel:${hospitalInfo.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 text-[15px] font-bold no-underline shrink-0"
                style={{
                  fontFamily: 'var(--font-manrope)',
                  backgroundColor: 'var(--color-brand-orange)',
                  color: '#ffffff',
                  boxShadow: '0 4px 14px rgba(247,148,29,0.35)',
                }}
              >
                <IconPhone size={18} />
                Call to book
              </a>
            </div>

            <p className="text-[13px] font-medium leading-[1.7] italic" style={textStyle}>
              This article is for general information and does not replace a consultation with a qualified doctor.
            </p>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[14px] font-bold no-underline"
              style={{ fontFamily: 'var(--font-manrope)', color: 'var(--color-brand-orange)' }}
            >
              <IconArrowLeft size={16} />
              All articles
            </Link>
          </div>
        </div>
      </article>

      <PageNavigation />
    </>
  );
}
