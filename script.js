// ============================================
// Premium Portfolio JavaScript - Enhanced
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all features
    initMobileMenu();
    initThemeToggle();
    initNavigation();
    initScrollEffects();
    initScrollAnimations();
    initPageLoad();

    // Mark page as loaded
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 100);
});

// ============================================
// Mobile Menu Functionality - Enhanced
// ============================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (!hamburger || !navMenu) {
        return;
    }

    // Toggle menu function
    function toggleMenu() {
        const isActive = hamburger.classList.contains('active');

        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Update ARIA attributes
        hamburger.setAttribute('aria-expanded', !isActive);
        navMenu.setAttribute('aria-hidden', isActive);

        // Prevent body scroll when menu is open
        document.body.style.overflow = !isActive ? 'hidden' : '';

        // Add animation class
        if (!isActive) {
            navMenu.style.animation = 'slideIn 0.3s ease-out';
        }
    }

    // Click event
    hamburger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });

    // Touch event for mobile
    hamburger.addEventListener('touchend', function (e) {
        e.preventDefault();
        toggleMenu();
    });

    // Keyboard support
    hamburger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            setTimeout(() => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }, 100);
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// Theme Toggle Functionality - Enhanced
// ============================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');

    if (!themeToggle) {
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Toggle theme on click
    themeToggle.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        // Add transition class for smooth theme change
        document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';

        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);

        // Remove transition after animation
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    });

    // Keyboard support
    themeToggle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            themeToggle.click();
        }
    });
}

// Apply theme with smooth transition
function applyTheme(theme) {
    const body = document.body;

    if (theme === 'dark') {
        body.classList.add('dark-theme');
    } else {
        body.classList.remove('dark-theme');
    }

    // Update theme meta tag
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
        metaTheme = document.createElement('meta');
        metaTheme.name = 'theme-color';
        document.head.appendChild(metaTheme);
    }
    metaTheme.content = theme === 'dark' ? '#0a0f0f' : '#5a8a8a';
}

// ============================================
// Navigation Active State - Enhanced
// ============================================
function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');

        const href = link.getAttribute('href');
        const linkPage = href.split('/').pop();

        if (linkPage === currentPage ||
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return;

            e.preventDefault();
            const targetId = href.slice(1);
            const target = document.getElementById(targetId);

            if (target) {
                const headerHeight = document.querySelector('.navbar')?.offsetHeight || 80;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Scroll Effects - Enhanced
// ============================================
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const emailDisplay = document.querySelector('.email-display');

    if (!navbar) return;

    let lastScroll = 0;
    let ticking = false;

    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar shadow and background on scroll
        if (scrollY > 50) {
            navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.12)';
            navbar.style.background = 'rgba(248, 250, 249, 0.98)';
            if (emailDisplay) {
                emailDisplay.style.opacity = '0.85';
            }
        } else {
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            navbar.style.background = 'rgba(248, 250, 249, 0.95)';
            if (emailDisplay) {
                emailDisplay.style.opacity = '1';
            }
        }

        // Dark theme navbar adjustments
        if (document.body.classList.contains('dark-theme')) {
            if (scrollY > 50) {
                navbar.style.background = 'rgba(26, 31, 31, 0.98)';
                navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(26, 31, 31, 0.95)';
                navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.3)';
            }
        }

        lastScroll = scrollY;
    }

    // Throttle scroll events with requestAnimationFrame
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Initial call
    handleScroll();
}

// ============================================
// Scroll Animations - Intersection Observer
// ============================================
function initScrollAnimations() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        return; // Skip animations if user prefers reduced motion
    }

    // Create intersection observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.featured-card, .skill-category, .stat');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ============================================
// Page Load Animation
// ============================================
function initPageLoad() {
    // Add fade-in animation to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';

    window.addEventListener('load', function () {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // If page is already loaded
    if (document.readyState === 'complete') {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
}

// ============================================
// Utility Functions
// ============================================

// Smooth number counter animation for stats
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 16);
}

// Initialize number animations when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber) {
                const text = statNumber.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number && !statNumber.dataset.animated) {
                    statNumber.dataset.animated = 'true';
                    statNumber.textContent = '0' + (text.includes('+') ? '+' : '');
                    animateNumber(statNumber, number, 1500);
                }
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe all stat elements
document.addEventListener('DOMContentLoaded', function () {
    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
});


// ============================================
// Blog Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Check if we're on the homepage and render latest posts
    const latestBlogGrid = document.getElementById('latest-blog-grid');
    if (latestBlogGrid && typeof blogPosts !== 'undefined') {
        renderLatestPosts(latestBlogGrid);
    }

    // Check if we're on the blog listing page
    const blogListingGrid = document.getElementById('blog-listing-grid');
    if (blogListingGrid && typeof blogPosts !== 'undefined') {
        renderAllPosts(blogListingGrid);
    }

    // Check if we're on a single post page
    const blogContent = document.getElementById('blog-content');
    if (blogContent && typeof blogPosts !== 'undefined') {
        renderSinglePost();
    }
});

function renderLatestPosts(container) {
    // Get latest 3 posts
    const latestPosts = blogPosts.slice(0, 3);

    // Clear container
    container.innerHTML = '';

    latestPosts.forEach(post => {
        const article = createPostCard(post);
        container.appendChild(article);
    });
}

function renderAllPosts(container) {
    // Clear container
    container.innerHTML = '';

    blogPosts.forEach(post => {
        const article = createPostCard(post);
        container.appendChild(article);
    });
}

function createPostCard(post) {
    const article = document.createElement('article');
    article.className = 'blog-card';

    // Default image if none provided
    const imageSrc = post.image || 'img/protein_database.png';

    article.innerHTML = `
        <div class="blog-image">
            <img src="${imageSrc}" alt="${post.title}" loading="lazy">
        </div>
        <div class="blog-content">
            <div class="blog-meta">
                <span class="blog-date">${formatDate(post.date)}</span>
                <span class="blog-author">${post.author || 'Shad Khan'}</span>
            </div>
            <h3 class="blog-title">
                <a href="post.html?id=${post.id}">${post.title}</a>
            </h3>
            <p class="blog-summary">${post.summary}</p>
            <a href="post.html?id=${post.id}" class="blog-link">Read Article →</a>
        </div>
    `;

    return article;
}

function renderSinglePost() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (!postId) {
        window.location.href = 'blog.html';
        return;
    }

    const post = blogPosts.find(p => p.id === postId || p.slug === postId);

    if (!post) {
        document.getElementById('blog-content').innerHTML = `
            <div class="container" style="text-align: center; padding: 100px 0;">
                <h2>Post Not Found</h2>
                <p>The article you are looking for does not exist.</p>
                <a href="blog.html" class="btn btn-primary">Back to Blog</a>
            </div>
        `;
        return;
    }

    // Update Page Title
    document.title = `${post.title} - Shad Khan`;

    // Render Content
    const contentContainer = document.getElementById('blog-content');
    const imageSrc = post.image || 'img/protein_database.png';

    contentContainer.innerHTML = `
        <article class="single-post">
            <header class="post-header">
                <div class="container">
                    <span class="post-date">${formatDate(post.date)}</span>
                    <h1 class="post-title">${post.title}</h1>
                    <div class="post-meta">
                        <span class="post-author">By ${post.author || 'Shad Khan'}</span>
                    </div>
                </div>
            </header>
            
            <div class="post-image-hero">
                <div class="container">
                    <img src="${imageSrc}" alt="${post.title}">
                </div>
            </div>
            
            <div class="container">
                <div class="post-body">
                    ${post.content}
                </div>
                
                <div class="post-footer">
                    <a href="blog.html" class="btn btn-outline">← Back to All Articles</a>
                </div>
            </div>
        </article>
    `;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Console welcome message
console.log('%c🌊 Shad Khan Portfolio', 'color: #5a8a8a; font-weight: bold; font-size: 16px;');
console.log('%cLife Sciences Student & Bioinformatics Developer', 'color: #3a5a5a; font-size: 12px;');
console.log('%cPremium Design • Fully Responsive • Dark Mode Ready', 'color: #6b8b8a; font-size: 10px;');
