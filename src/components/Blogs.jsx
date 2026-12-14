import React, { useEffect, useMemo, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { styles } from '../style'
import { blogConfig } from '../constants/constants'
import { SectionWrapper } from '../hoc'
import { textVariant } from '../utils/motion'

const stripHtml = (html = '') =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

const parseDate = (dateStr) => {
  if (!dateStr) return null
  const normalized =
    /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(dateStr)
      ? `${dateStr.replace(' ', 'T')}Z`
      : dateStr
  const parsed = new Date(normalized)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

const formatDateIST = (dateStr) => {
  const parsed = parseDate(dateStr)
  if (!parsed) return dateStr || ''
  return parsed.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const estimateReadTime = (html = '') => {
  const plain = stripHtml(html)
  if (!plain) return ''
  const words = plain.split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

const fetchWithTimeout = async (url, timeoutMs = 6000) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return res
  } finally {
    clearTimeout(timer)
  }
}

const parseRssXml = (xmlText) => {
  const doc = new DOMParser().parseFromString(xmlText, 'text/xml')
  if (doc.querySelector('parsererror')) {
    throw new Error('Failed to parse RSS XML')
  }
  const items = Array.from(doc.querySelectorAll('item'))
  if (items.length === 0) {
    throw new Error('No RSS items found')
  }
  return items.map((item) => {
    const link = item.querySelector('link')?.textContent?.trim() || ''
    const guid = item.querySelector('guid')?.textContent?.trim() || link
    const title = item.querySelector('title')?.textContent?.trim() || 'Untitled'
    const description = stripHtml(item.querySelector('description')?.textContent || '')
    const rawDate = item.querySelector('pubDate')?.textContent?.trim() || ''
    const parsedDate = parseDate(rawDate)
    const pubDate = formatDateIST(rawDate)
    const timestamp = parsedDate ? parsedDate.getTime() : 0
    const coverImage = item.querySelector('enclosure')?.getAttribute('url') || ''
    const encodedContent =
      item.getElementsByTagNameNS('http://purl.org/rss/1.0/modules/content/', 'encoded')[0]?.textContent ||
      item.getElementsByTagName('content:encoded')[0]?.textContent ||
      ''
    const readTime = estimateReadTime(encodedContent || description)
    const allCategories = Array.from(item.querySelectorAll('category'))
      .map((el) => el.textContent?.trim())
      .filter(Boolean)

    return {
      id: guid,
      title,
      description,
      link,
      pubDate,
      timestamp,
      readTime,
      coverImage,
      categories: allCategories.slice(0, 3),
      allCategories,
    }
  })
}

const fetchAllPostsFromXml = async () => {
  const res = await fetchWithTimeout('/rss-feed.xml')
  const xmlText = await res.text()
  return parseRssXml(xmlText)
}

const fetchFromRss2JsonFallback = async (rssUrl) => {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`
  const res = await fetchWithTimeout(endpoint)
  const data = await res.json()
  if (data.status !== 'ok' || !Array.isArray(data.items)) {
    throw new Error('Invalid RSS2JSON response')
  }
  return data.items.map((item) => ({
    id: item.guid || item.link,
    title: item.title,
    description: stripHtml(item.description),
    link: item.link,
    pubDate: formatDateIST(item.pubDate),
    timestamp: parseDate(item.pubDate)?.getTime() || 0,
    readTime: estimateReadTime(item.content || item.description),
    coverImage: item.enclosure?.link || item.thumbnail || '',
    categories: (item.categories || []).slice(0, 3),
    allCategories: item.categories || [],
  }))
}

const BlogSkeleton = () => (
  <div className='bg-tertiary border border-white/10 rounded-2xl overflow-hidden animate-pulse flex flex-col'>
    <div className='w-full h-44 bg-black-100/80' />
    <div className='p-5 flex flex-col gap-3 flex-1'>
      <div className='h-3 w-24 bg-white/10 rounded' />
      <div className='h-5 w-11/12 bg-white/15 rounded' />
      <div className='h-4 w-full bg-white/10 rounded' />
      <div className='h-4 w-4/5 bg-white/10 rounded' />
      <div className='mt-auto pt-3 flex gap-2'>
        <div className='h-5 w-14 bg-white/10 rounded-full' />
        <div className='h-5 w-16 bg-white/10 rounded-full' />
      </div>
    </div>
  </div>
)

const FeaturedBlogCard = ({ post }) => (
  <motion.a
    href={post.link}
    target='_blank'
    rel='noopener noreferrer'
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className='mt-8 grid grid-cols-1 lg:grid-cols-12 bg-tertiary border border-white/10 hover:border-[#915eff]/60 hover:bg-[#1e1845] rounded-2xl overflow-hidden shadow-card transition-all duration-200 group'
  >
    <div className='lg:col-span-5 relative min-h-[220px] lg:min-h-[280px] bg-black-100 overflow-hidden'>
      {post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
        />
      ) : (
        <div className='w-full h-full bg-gradient-to-br from-[#915eff]/30 via-tertiary to-[#38bdf8]/20 flex items-center justify-center'>
          <span className='text-secondary text-[14px] font-medium'>Sahil's Terminal</span>
        </div>
      )}
    </div>

    <div className='lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4'>
      <div>
        <div className='flex flex-wrap items-center gap-3'>
          <span className='text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#915eff]/20 text-[#c4b5fd] border border-[#915eff]/40'>
            Latest Article
          </span>
          {(post.pubDate || post.readTime) && (
            <div className='flex items-center gap-2 text-secondary text-[12px] font-medium'>
              {post.pubDate && <span>{post.pubDate}</span>}
              {post.pubDate && post.readTime && <span>·</span>}
              {post.readTime && <span className='text-[#c4b5fd]'>{post.readTime}</span>}
            </div>
          )}
        </div>

        <h3 className='mt-3 text-white font-bold text-[22px] sm:text-[26px] leading-[32px] group-hover:text-[#915eff] transition-colors'>
          {post.title}
        </h3>

        {post.description && (
          <p className='mt-3 text-secondary text-[15px] leading-[24px]'>
            {post.description}
          </p>
        )}
      </div>

      <div className='flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10'>
        <div className='flex flex-wrap gap-1.5'>
          {post.categories.map((tag) => (
            <span
              key={tag}
              className='text-[11px] font-medium px-2.5 py-0.5 rounded-full text-[#c4b5fd] bg-[#915eff]/15 border border-[#915eff]/30'
            >
              #{tag}
            </span>
          ))}
        </div>

        <span className='inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#c4b5fd] group-hover:text-[#915eff] transition-colors'>
          <span>Read Full Article</span>
          <span className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'>↗</span>
        </span>
      </div>
    </div>
  </motion.a>
)

const BlogCard = ({ post, index }) => (
  <motion.a
    href={post.link}
    target='_blank'
    rel='noopener noreferrer'
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: index * 0.05 }}
    className='bg-tertiary border border-white/10 hover:border-[#915eff]/60 hover:bg-[#1e1845] rounded-2xl overflow-hidden flex flex-col shadow-card transition-all duration-200 group'
  >
    <div className='relative w-full h-44 bg-black-100 overflow-hidden'>
      {post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          loading='lazy'
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
        />
      ) : (
        <div className='w-full h-full bg-gradient-to-br from-[#915eff]/30 via-tertiary to-[#38bdf8]/20 flex items-center justify-center'>
          <span className='text-secondary text-[13px] font-medium'>Sahil's Terminal</span>
        </div>
      )}
    </div>

    <div className='p-5 flex flex-col flex-1'>
      {(post.pubDate || post.readTime) && (
        <div className='flex items-center gap-2 text-secondary text-[12px] font-medium'>
          {post.pubDate && <span>{post.pubDate}</span>}
          {post.pubDate && post.readTime && <span>·</span>}
          {post.readTime && <span className='text-[#c4b5fd]'>{post.readTime}</span>}
        </div>
      )}

      <h3 className='mt-2 text-white font-bold text-[18px] leading-[25px] group-hover:text-[#915eff] transition-colors'>
        {post.title}
      </h3>

      {post.description && (
        <p className='mt-2.5 text-secondary text-[14px] leading-[22px] overflow-hidden' style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
          {post.description}
        </p>
      )}

      <div className='mt-auto pt-4 flex flex-col gap-3'>
        {post.categories.length > 0 && (
          <div className='flex flex-wrap gap-1.5'>
            {post.categories.map((tag) => (
              <span
                key={tag}
                className='text-[11px] font-medium px-2.5 py-0.5 rounded-full text-[#c4b5fd] bg-[#915eff]/15 border border-[#915eff]/30'
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className='flex items-center justify-between pt-2 border-t border-white/10 text-[13px] font-semibold text-[#c4b5fd] group-hover:text-[#915eff] transition-colors'>
          <span>Read on Hashnode</span>
          <span className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'>↗</span>
        </div>
      </div>
    </div>
  </motion.a>
)

const PAGE_SIZE = 6
const CACHE_KEY = 'portfolio_blogs_cache'

const readCachedPosts = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null
  } catch {
    return null
  }
}

const writeCachedPosts = (posts) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(posts))
  } catch {
    // Ignore storage errors (e.g., private mode)
  }
}

const Blogs = () => {
  const initialCached = useMemo(() => readCachedPosts(), [])
  const [posts, setPosts] = useState(initialCached || [])
  const [loading, setLoading] = useState(!initialCached)
  const [error, setError] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTag, setActiveTag] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [searchQuery, activeTag, sortOrder])

  const topTags = useMemo(() => {
    const counts = new Map()
    posts.forEach((post) => {
      const seenInPost = new Set()
      ;(post.allCategories || post.categories || []).forEach((rawTag) => {
        const key = rawTag.toLowerCase()
        if (seenInPost.has(key)) return
        seenInPost.add(key)
        const existing = counts.get(key)
        if (existing) {
          existing.count += 1
        } else {
          counts.set(key, { label: rawTag, key, count: 1 })
        }
      })
    })
    return Array.from(counts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [posts])

  const searchFilteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((post) => {
      const tags = (post.allCategories || post.categories || []).map((t) => t.toLowerCase())
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        tags.some((t) => t.includes(q))
      )
    })
  }, [posts, searchQuery])

  const getTagCount = useCallback(
    (tagKey) =>
      searchFilteredPosts.filter((post) =>
        (post.allCategories || post.categories || []).some((t) => t.toLowerCase() === tagKey)
      ).length,
    [searchFilteredPosts]
  )

  const filteredPosts = useMemo(() => {
    const base =
      activeTag === 'All'
        ? searchFilteredPosts
        : searchFilteredPosts.filter((post) =>
            (post.allCategories || post.categories || []).some(
              (t) => t.toLowerCase() === activeTag.toLowerCase()
            )
          )

    return [...base].sort((a, b) =>
      sortOrder === 'newest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp
    )
  }, [searchFilteredPosts, activeTag, sortOrder])

  const showFeatured =
    sortOrder === 'newest' && activeTag === 'All' && !searchQuery.trim() && filteredPosts.length > 0
  const featuredPost = showFeatured ? filteredPosts[0] : null
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts
  const totalShown = Math.min(visibleCount, gridPosts.length) + (featuredPost ? 1 : 0)

  const loadPosts = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const xmlPosts = await fetchAllPostsFromXml(blogConfig.rssUrl)
      setPosts(xmlPosts)
      writeCachedPosts(xmlPosts)
    } catch {
      try {
        const fallbackPosts = await fetchFromRss2JsonFallback(blogConfig.rssUrl)
        setPosts(fallbackPosts)
        writeCachedPosts(fallbackPosts)
      } catch (fallbackErr) {
        console.error('Failed to load blog posts:', fallbackErr)
        setError(true)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!initialCached) {
      loadPosts()
    }
  }, [initialCached, loadPosts])

  return (
    <React.Fragment>
      <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
        <motion.div variants={textVariant()}>
          <div className='flex items-center gap-3'>
            <p className={`${styles.sectionSubText}`}>
              {blogConfig.subtitle}
            </p>
            {!loading && posts.length > 0 && (
              <span className='text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#915eff]/15 text-[#c4b5fd] border border-[#915eff]/30'>
                {posts.length} Articles
              </span>
            )}
          </div>
          <h2 className={`${styles.sectionHeadText}`}>
            {blogConfig.title}
          </h2>
          <p className='mt-3 text-secondary text-[16px] max-w-2xl leading-[26px]'>
            {blogConfig.description}
          </p>
        </motion.div>

        <a
          href={blogConfig.blogUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='self-start sm:self-end px-5 py-2.5 rounded-xl bg-tertiary hover:bg-[#1e1845] border border-white/15 hover:border-[#915eff]/60 text-white text-[14px] font-semibold transition-all duration-200 shrink-0'
        >
          Visit Hashnode ↗
        </a>
      </div>

      {loading && (
        <div className='mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <BlogSkeleton key={n} />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className='mt-10 bg-tertiary border border-white/10 rounded-2xl p-8 text-center'>
          <p className='text-secondary text-[15px]'>
            Couldn't load the RSS feed right now. You can read all articles directly on Hashnode.
          </p>
          <div className='mt-5 flex flex-wrap justify-center gap-3'>
            <button
              type='button'
              onClick={loadPosts}
              className='px-5 py-2.5 rounded-xl bg-[#915eff] hover:bg-[#7c4dff] text-white text-[14px] font-semibold transition-colors'
            >
              Try Again
            </button>
            <a
              href={blogConfig.blogUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='px-5 py-2.5 rounded-xl bg-black-100 border border-white/15 hover:border-[#915eff]/60 text-white text-[14px] font-semibold transition-colors'
            >
              Open Hashnode ↗
            </a>
          </div>
        </div>
      )}

      {!loading && !error && (
        <React.Fragment>
          {/* Search, Sort & Dynamic Tag Filters */}
          <div className='mt-8 flex flex-col gap-4'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
              <div className='relative max-w-md w-full'>
                <svg
                  className='w-4 h-4 text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth={2}
                >
                  <path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z' />
                </svg>
                <input
                  type='text'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder='Search articles by title, topic, or tag...'
                  className='w-full bg-tertiary border border-white/10 focus:border-[#915eff]/70 rounded-xl pl-11 pr-10 py-2.5 text-[14px] text-white placeholder:text-secondary outline-none transition-colors'
                />
                {searchQuery && (
                  <button
                    type='button'
                    onClick={() => setSearchQuery('')}
                    aria-label='Clear search'
                    className='absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-white text-[16px] px-1'
                  >
                    ×
                  </button>
                )}
              </div>

              <div className='inline-flex self-start bg-tertiary border border-white/10 rounded-xl p-1 gap-1 shrink-0'>
                {[
                  { id: 'newest', label: 'Newest' },
                  { id: 'oldest', label: 'Oldest' },
                ].map((opt) => {
                  const isActive = sortOrder === opt.id
                  return (
                    <button
                      key={opt.id}
                      type='button'
                      onClick={() => setSortOrder(opt.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-[#915eff] text-white shadow-sm'
                          : 'text-secondary hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {topTags.length > 0 && (
              <div className='flex flex-wrap gap-2'>
                <button
                  type='button'
                  onClick={() => setActiveTag('All')}
                  className={`px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-200 border flex items-center gap-1.5 ${
                    activeTag === 'All'
                      ? 'bg-[#915eff] text-white border-[#915eff] shadow-md shadow-[#915eff]/25'
                      : 'bg-tertiary text-secondary border-white/10 hover:text-white hover:border-[#915eff]/50'
                  }`}
                >
                  <span>All</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                      activeTag === 'All' ? 'bg-white/20 text-white' : 'bg-black-100/80 text-secondary'
                    }`}
                  >
                    {searchFilteredPosts.length}
                  </span>
                </button>

                {topTags.map((tag) => {
                  const isActive = activeTag.toLowerCase() === tag.key
                  const count = getTagCount(tag.key)
                  const isEmpty = count === 0
                  return (
                    <button
                      key={tag.key}
                      type='button'
                      disabled={isEmpty}
                      onClick={() => setActiveTag(tag.label)}
                      className={`px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-200 border flex items-center gap-1.5 ${
                        isEmpty
                          ? 'bg-tertiary/40 text-secondary/50 border-white/5 opacity-45 cursor-not-allowed'
                          : isActive
                            ? 'bg-[#915eff] text-white border-[#915eff] shadow-md shadow-[#915eff]/25'
                            : 'bg-tertiary text-secondary border-white/10 hover:text-white hover:border-[#915eff]/50'
                      }`}
                    >
                      <span>#{tag.label}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                          isActive ? 'bg-white/20 text-white' : 'bg-black-100/80 text-secondary'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {filteredPosts.length > 0 ? (
            <React.Fragment>
              {featuredPost && <FeaturedBlogCard post={featuredPost} />}

              {gridPosts.length > 0 && (
                <div className='mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {gridPosts.slice(0, visibleCount).map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              )}

              {visibleCount < gridPosts.length && (
                <div className='mt-10 flex flex-col items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className='px-6 py-3 rounded-xl bg-tertiary hover:bg-[#1e1845] border border-white/15 hover:border-[#915eff]/60 text-white text-[14px] font-semibold transition-all duration-200'
                  >
                    Load More Articles ({gridPosts.length - visibleCount} remaining)
                  </button>
                  <span className='text-secondary text-[12px]'>
                    Showing {totalShown} of {filteredPosts.length} articles
                  </span>
                </div>
              )}
            </React.Fragment>
          ) : (
            <div className='mt-10 bg-tertiary/60 border border-white/10 rounded-2xl p-8 text-center'>
              <p className='text-secondary text-[15px]'>
                No articles matched your search or tag filter.
              </p>
              <button
                type='button'
                onClick={() => {
                  setSearchQuery('')
                  setActiveTag('All')
                }}
                className='mt-4 px-4 py-2 rounded-xl bg-[#915eff] hover:bg-[#7c4dff] text-white text-[14px] font-medium transition-colors'
              >
                Reset Filters
              </button>
            </div>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
  )
}

export default SectionWrapper(Blogs, 'blogs')
