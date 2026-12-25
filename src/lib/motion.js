import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Reveal-on-scroll for any element carrying the `.reveal` class.
 * Mobile-safe: only fade-up, subtle reveal, and counters run on every breakpoint.
 * Heavy parallax / scrubbed timelines are gated to desktop via gsap.matchMedia.
 */
export function initRevealAnimations() {
  const ctx = gsap.context(() => {
    // --- Run on ALL breakpoints -------------------------------------------

    // Generic reveal (fade-up / fade)
    gsap.utils.toArray('.reveal').forEach((el) => {
      const delay = parseFloat(el.dataset.delay || '0')
      gsap.fromTo(
        el,
        { opacity: 0, y: el.classList.contains('reveal-fade') ? 0 : 42 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // Stagger groups
    gsap.utils.toArray('[data-stagger]').forEach((container) => {
      const items = container.querySelectorAll('[data-stagger-item]')
      gsap.fromTo(
        items,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // Number counters
    gsap.utils.toArray('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count)
      const suffix = el.dataset.suffix || ''
      const prefix = el.dataset.prefix || ''
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      const obj = { val: 0 }
      gsap.to(obj, {
        val: end,
        duration: 2.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = prefix + obj.val.toFixed(decimals) + suffix
        },
      })
    })

    // --- Desktop-only (>= 1024px) -----------------------------------------
    // Heavy parallax + scrubbed horizontal timeline disabled on mobile/tablet
    // for performance and to avoid jank / layout thrash.
    ScrollTrigger.matchMedia({
      '(min-width: 1024px)': () => {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || '0.2')
          gsap.to(el, {
            yPercent: -speed * 100,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('[data-parallax-scope]') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        gsap.utils.toArray('[data-timeline]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              ease: 'none',
              scrollTrigger: {
                trigger: line.closest('[data-timeline-scope]') || line,
                start: 'top 70%',
                end: 'bottom 60%',
                scrub: true,
              },
            }
          )
        })
      },
    })

    // --- Mobile/tablet-only (< 1024px) ------------------------------------
    // Vertical timeline fill for the mobile How-It-Works layout.
    ScrollTrigger.matchMedia({
      '(max-width: 1023px)': () => {
        gsap.utils.toArray('[data-timeline-v]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: line.closest('[data-timeline-scope]') || line,
                start: 'top 75%',
                end: 'bottom 70%',
                scrub: true,
              },
            }
          )
        })
      },
    })
  })

  return () => ctx.revert()
}

/** Refresh ScrollTrigger after layout/images settle. */
export function refreshScroll() {
  ScrollTrigger.refresh()
}