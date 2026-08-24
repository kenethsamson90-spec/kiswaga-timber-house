import React, { useEffect } from 'react'

interface SeoProps {
  title: string
  description?: string
  path?: string
  image?: string
  noindex?: boolean
}

const SITE_NAME = 'Kiswaga Timber House'

export const Seo: React.FC<SeoProps> = ({ title, description, path = '/', image, noindex = false }) => {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`
    document.title = fullTitle

    const setMeta = (name: string, content?: string) => {
      if (!content) return
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    const setProperty = (prop: string, content?: string) => {
      if (!content) return
      let el = document.querySelector(`meta[property="${prop}"]`) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('property', prop)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('description', description || '')
    setProperty('og:title', fullTitle)
    setProperty('og:description', description || '')
    if (image) setProperty('og:image', image)
    setProperty('og:type', 'website')
    setMeta('twitter:card', image ? 'summary_large_image' : 'summary')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description || '')
    if (image) setMeta('twitter:image', image)

    // canonical
    try {
      const origin = window.location.origin
      const href = origin + path
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', href)
    } catch (e) {
      // noop in SSR or restricted env
    }

    // robots
    if (noindex) {
      let el = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', 'robots')
        document.head.appendChild(el)
      }
      el.setAttribute('content', 'noindex')
    }
  }, [title, description, path, image, noindex])

  // HMR-friendly debug: export a no-op to trigger module replacement when edited
  // (keeps runtime behaviour unchanged)
  if (import.meta.hot) {
    import.meta.hot.accept()
  }

  return null
}

export default Seo
