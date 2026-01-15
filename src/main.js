// ============================================================
// Main JavaScript Entry Point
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
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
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

    document.querySelectorAll('.service-card, .data-card').forEach(el => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
        observer.observe(el)
    })
}

// Add animate-in styles
const style = document.createElement('style')
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`
document.head.appendChild(style)

// Initialize animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateOnScroll)
} else {
    animateOnScroll()
}

console.log('✅ Bootstrap Demo Portfolio loaded successfully!')
