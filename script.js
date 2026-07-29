// ============================================
// Premium Portfolio JavaScript & Data Controller
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all core UI features
    initMobileMenu();
    initThemeToggle();
    initNavigation();
    initScrollEffects();
    initScrollAnimations();
    initCvModal();

    // Data Store Initialization
    const data = getPortfolioData();

    // Render Dynamic Content Sections
    renderProjects(data.projects);
    renderBlogPosts(data.blogPosts);
    renderCertificates(data.certificates);
    initBlogSearchFilter(data.blogPosts);
    initCertSearchFilter(data.certificates);

    // Single Post page
    const blogContent = document.getElementById('blog-content');
    if (blogContent) {
        renderSinglePost(data.blogPosts);
    }

    // Mark page loaded
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 100);
});

// Get portfolio data from store or default
function getPortfolioData() {
    if (window.PortfolioStore) {
        return window.PortfolioStore.getData();
    }
    if (window.portfolioData) {
        return window.portfolioData;
    }
    return { blogPosts: [], projects: [], certificates: [], cvData: {} };
}

// ============================================
// CV Modal Functionality
// ============================================
function initCvModal() {
    const cvBtn = document.getElementById('cvBtn');
    const cvModal = document.getElementById('cvModal');
    const closeCvModal = document.getElementById('closeCvModal');

    if (!cvModal) return;

    if (cvBtn) {
        cvBtn.addEventListener('click', function (e) {
            e.preventDefault();
            cvModal.classList.add('active');
            cvModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeCvModal) {
        closeCvModal.addEventListener('click', function () {
            cvModal.classList.remove('active');
            cvModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        });
    }

    cvModal.addEventListener('click', function (e) {
        if (e.target === cvModal) {
            cvModal.classList.remove('active');
            cvModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// Mobile Menu Functionality
// ============================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (!hamburger || !navMenu) return;

    function toggleMenu() {
        const isActive = hamburger.classList.contains('active');
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isActive);
        document.body.style.overflow = !isActive ? 'hidden' : '';
    }

    hamburger.addEventListener('click', function (e) {
        e.preventDefault();
        toggleMenu();
    });

    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

// ============================================
// Theme Toggle
// ============================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', function (e) {
        e.preventDefault();
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.content = theme === 'dark' ? '#090d11' : '#0d9488';
    }
}

// ============================================
// Active Navigation State
// ============================================
function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (!href) return;
        const linkPage = href.split('/').pop();

        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });
}

// ============================================
// Scroll Effects
// ============================================
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const emailDisplay = document.querySelector('.email-display');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
            if (emailDisplay) emailDisplay.style.opacity = '0.85';
        } else {
            navbar.classList.remove('scrolled');
            if (emailDisplay) emailDisplay.style.opacity = '1';
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.featured-card, .skill-category, .stat, .certificate-card, .blog-card');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
        observer.observe(el);
    });
}

// ============================================
// DYNAMIC PROJECTS RENDERER
// ============================================
function renderProjects(projectsList) {
    const homeGrid = document.getElementById('home-projects-grid');
    const pageGrid = document.getElementById('projects-listing-grid');

    if (!homeGrid && !pageGrid) return;

    const itemsToRender = projectsList || [];

    if (homeGrid) {
        homeGrid.innerHTML = itemsToRender.slice(0, 2).map(proj => createProjectCardHTML(proj)).join('');
    }
    if (pageGrid) {
        pageGrid.innerHTML = itemsToRender.map(proj => createProjectCardHTML(proj)).join('');
    }
}

function createProjectCardHTML(proj) {
    const imageSrc = proj.image || 'img/glucose_estimator.png';
    const techBadges = (proj.techStack || []).map(t => `<span class="tag-pill">${t}</span>`).join(' ');

    return `
        <article class="featured-card">
            <div class="featured-image">
                <img src="${imageSrc}" alt="${proj.title}" loading="lazy">
            </div>
            <div class="featured-content">
                <div style="margin-bottom: 8px;">${techBadges}</div>
                <h3 class="featured-title">${proj.title}</h3>
                <p class="featured-description">${proj.description}</p>
                <a href="${proj.demoUrl || 'projects.html'}" class="featured-link">
                    <span>Learn More</span>
                    <i class="fas fa-chevron-right"></i>
                </a>
            </div>
        </article>
    `;
}

// ============================================
// DYNAMIC CERTIFICATES RENDERER
// ============================================
function renderCertificates(certsList) {
    const homeGrid = document.getElementById('home-certificates-grid');
    const pageGrid = document.getElementById('certificates-grid');

    if (!homeGrid && !pageGrid) return;

    const list = certsList || [];

    if (homeGrid) {
        homeGrid.innerHTML = list.slice(0, 3).map(cert => createCertificateCardHTML(cert)).join('');
    }
    if (pageGrid) {
        pageGrid.innerHTML = list.map(cert => createCertificateCardHTML(cert)).join('');
    }
}

function createCertificateCardHTML(cert) {
    const skillsHtml = (cert.skills || []).map(s => `<span class="cert-skill-tag">${s}</span>`).join('');
    const iconClass = cert.category === 'Bioinformatics' ? 'fa-dna' : (cert.category === 'Laboratory' ? 'fa-flask' : 'fa-certificate');

    return `
        <div class="certificate-card" data-category="${cert.category}">
            <div>
                <div class="cert-header">
                    <div class="cert-icon-wrapper">
                        <i class="fas ${iconClass}"></i>
                    </div>
                    <div>
                        <h3 class="cert-title">${cert.title}</h3>
                        <div class="cert-issuer">${cert.issuer}</div>
                    </div>
                </div>
                <div class="cert-date"><i class="far fa-calendar-alt"></i> ${cert.date} • ${cert.category}</div>
                <div class="cert-skills">${skillsHtml}</div>
            </div>
            <div>
                <a href="${cert.credentialUrl || '#'}" target="_blank" rel="noopener" class="cert-verify-link">
                    <span>Verify Credential</span>
                    <i class="fas fa-external-link-alt" style="font-size: 0.75rem;"></i>
                </a>
            </div>
        </div>
    `;
}

function initCertSearchFilter(certsList) {
    const searchInput = document.getElementById('certSearchInput');
    const filterPills = document.getElementById('certFilterPills');
    if (!searchInput && !filterPills) return;

    let activeFilter = 'all';
    let searchQuery = '';

    function filterAndRender() {
        let filtered = certsList || [];

        if (activeFilter !== 'all') {
            filtered = filtered.filter(c => c.category === activeFilter);
        }
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(c => 
                c.title.toLowerCase().includes(q) || 
                c.issuer.toLowerCase().includes(q) ||
                (c.skills || []).some(s => s.toLowerCase().includes(q))
            );
        }
        renderCertificates(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            searchQuery = e.target.value;
            filterAndRender();
        });
    }

    if (filterPills) {
        filterPills.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                filterPills.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                activeFilter = this.dataset.filter;
                filterAndRender();
            });
        });
    }
}

// ============================================
// DYNAMIC BLOG POSTS RENDERER
// ============================================
function renderBlogPosts(postsList) {
    const homeGrid = document.getElementById('latest-blog-grid');
    const pageGrid = document.getElementById('blog-listing-grid');

    if (!homeGrid && !pageGrid) return;

    const list = postsList || [];

    if (homeGrid) {
        homeGrid.innerHTML = list.slice(0, 3).map(post => createPostCardHTML(post)).join('');
    }
    if (pageGrid) {
        pageGrid.innerHTML = list.map(post => createPostCardHTML(post)).join('');
    }
}

function createPostCardHTML(post) {
    const imageSrc = post.image || 'img/protein_database.png';
    const categoryBadge = post.category ? `<span class="tag-pill">${post.category}</span>` : '';

    return `
        <article class="blog-card" data-category="${post.category || 'General'}">
            <div class="blog-image">
                <img src="${imageSrc}" alt="${post.title}" loading="lazy">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span class="blog-date">${formatDate(post.date)}</span>
                    <span class="blog-author">• ${post.readTime || '4 min read'}</span>
                </div>
                <div style="margin-bottom: 6px;">${categoryBadge}</div>
                <h3 class="blog-title">
                    <a href="post.html?id=${post.id}">${post.title}</a>
                </h3>
                <p class="blog-summary">${post.summary}</p>
                <a href="post.html?id=${post.id}" class="blog-link">
                    <span>Read Article</span>
                    <i class="fas fa-chevron-right" style="font-size: 0.75rem;"></i>
                </a>
            </div>
        </article>
    `;
}

function initBlogSearchFilter(postsList) {
    const searchInput = document.getElementById('blogSearchInput');
    const filterPills = document.getElementById('blogFilterPills');
    if (!searchInput && !filterPills) return;

    let activeFilter = 'all';
    let searchQuery = '';

    function filterAndRender() {
        let filtered = postsList || [];

        if (activeFilter !== 'all') {
            filtered = filtered.filter(p => p.category === activeFilter);
        }
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.title.toLowerCase().includes(q) || 
                p.summary.toLowerCase().includes(q)
            );
        }
        renderBlogPosts(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            searchQuery = e.target.value;
            filterAndRender();
        });
    }

    if (filterPills) {
        filterPills.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                filterPills.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                activeFilter = this.dataset.filter;
                filterAndRender();
            });
        });
    }
}

function renderSinglePost(postsList) {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    const contentContainer = document.getElementById('blog-content');

    if (!contentContainer) return;

    if (!postId) {
        window.location.href = 'blog.html';
        return;
    }

    const post = (postsList || []).find(p => p.id === postId || p.slug === postId);

    if (!post) {
        contentContainer.innerHTML = `
            <div class="container" style="text-align: center; padding: 100px 0;">
                <h2>Article Not Found</h2>
                <p>The post you requested does not exist.</p>
                <a href="blog.html" class="btn btn-primary" style="margin-top: 16px;">Back to All Articles</a>
            </div>
        `;
        return;
    }

    document.title = `${post.title} — Shad Khan`;

    contentContainer.innerHTML = `
        <article class="single-post">
            <header class="post-header">
                <div class="container">
                    <div style="margin-bottom: 12px;">
                        <span class="tag-pill">${post.category || 'Article'}</span>
                        <span class="post-date" style="margin-left: 8px;">${formatDate(post.date)}</span>
                    </div>
                    <h1 class="post-title">${post.title}</h1>
                    <div class="post-meta">
                        <span>By ${post.author || 'Shad Khan'}</span> • <span>${post.readTime || '5 min read'}</span>
                    </div>
                </div>
            </header>
            
            <div class="post-image-hero">
                <div class="container">
                    <img src="${post.image || 'img/protein_database.png'}" alt="${post.title}">
                </div>
            </div>
            
            <div class="container">
                <div class="post-body">
                    ${post.content}
                </div>
                
                <div class="post-footer" style="margin-top: 40px; border-top: 1px solid var(--border-color); padding-top: 24px;">
                    <a href="blog.html" class="btn btn-outline"><i class="fas fa-arrow-left"></i> Back to All Articles</a>
                </div>
            </div>
        </article>
    `;
}

function formatDate(dateString) {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Console branding
console.log('%c🌊 Shad Khan — Computational Biology Portfolio', 'color: #0d9488; font-weight: bold; font-size: 14px;');
