// ============================================================
// Main JavaScript Entry Point - Premium Dark Theme
// ============================================================

// Import SCSS (Vite will compile this)
import './scss/main.scss'

// Import Bootstrap JavaScript components
import 'bootstrap/js/dist/collapse'
import 'bootstrap/js/dist/dropdown'

// ============================================================
// Navbar scroll effect
// ============================================================
const header = document.querySelector('.site-header')

if (header) {
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('site-header--scrolled')
        } else {
            header.classList.remove('site-header--scrolled')
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial check
}

// ============================================================
// Smooth scroll for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const targetId = this.getAttribute('href')
        if (targetId === '#') return

        const target = document.querySelector(targetId)
        if (target) {
            const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            })

            // Close mobile menu if open
            const navCollapse = document.querySelector('.navbar-collapse')
            if (navCollapse?.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse)
                bsCollapse?.hide()
            }
        }
    })
})

// ============================================================
// Animate elements on scroll (Intersection Observer)
// ============================================================
const animateOnScroll = () => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in')
                    observer.unobserve(entry.target)
                }
            })
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    )

    // Select all animatable elements
    const animatables = document.querySelectorAll('.fade-in-up, .scale-in, .service-card, .data-card, .feature-card, .stat-card')
    animatables.forEach(el => {
        if (!el.classList.contains('animate-in')) {
            observer.observe(el)
        }
    })
}

// ============================================================
// Number counter animation
// ============================================================
const animateCounters = () => {
    const counters = document.querySelectorAll('[data-count]')

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target
                    const target = parseFloat(counter.dataset.count)
                    const duration = 2000
                    const start = 0
                    const startTime = performance.now()

                    const updateCounter = (currentTime) => {
                        const elapsed = currentTime - startTime
                        const progress = Math.min(elapsed / duration, 1)

                        // Easing function (ease-out-expo)
                        const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
                        const current = start + (target - start) * easeOutExpo

                        // Format the number
                        if (target % 1 !== 0) {
                            counter.textContent = current.toFixed(1)
                        } else {
                            counter.textContent = Math.floor(current)
                        }

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter)
                        } else {
                            // Ensure final value is exact
                            counter.textContent = target % 1 !== 0 ? target.toFixed(1) : target
                        }
                    }

                    requestAnimationFrame(updateCounter)
                    counterObserver.unobserve(counter)
                }
            })
        },
        {
            threshold: 0.5
        }
    )

    counters.forEach(counter => counterObserver.observe(counter))
}

// ============================================================
// Active navigation link on scroll
// ============================================================
const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]')
    const navLinks = document.querySelectorAll('.nav-link')

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    }

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id')
                navLinks.forEach(link => {
                    link.classList.remove('active')
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active')
                    }
                })
            }
        })
    }, observerOptions)

    sections.forEach(section => sectionObserver.observe(section))
}

// ============================================================
// Parallax effect for hero shapes
// ============================================================
const initParallax = () => {
    const shapes = document.querySelectorAll('.hero__shapes .shape')

    if (shapes.length === 0) return

    let ticking = false

    const onMouseMove = (e) => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const x = (e.clientX / window.innerWidth - 0.5) * 2
                const y = (e.clientY / window.innerHeight - 0.5) * 2

                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 10
                    const xOffset = x * speed
                    const yOffset = y * speed
                    shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`
                })

                ticking = false
            })
            ticking = true
        }
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
}

// ============================================================
// Form submission prevention (demo only)
// ============================================================
const initForms = () => {
    const forms = document.querySelectorAll('form')
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault()
            // Add a visual feedback
            const button = form.querySelector('button[type="submit"]')
            if (button) {
                const originalText = button.innerHTML
                button.innerHTML = '<span class="btn-custom__text">已送出 ✓</span>'
                button.disabled = true

                setTimeout(() => {
                    button.innerHTML = originalText
                    button.disabled = false
                    form.reset()
                }, 2000)
            }
        })
    })
}

// ============================================================
// Initialize everything
// ============================================================
const init = () => {
    animateOnScroll()
    animateCounters()
    updateActiveNavLink()
    initParallax()
    initForms()

    console.log('✅ Premium Bootstrap Portfolio loaded successfully!')
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}
