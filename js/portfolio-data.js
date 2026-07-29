/* ==========================================================================
   PORTFOLIO DATA STORE - Centralized Data Management
   Stores Blog Posts, Projects, Certificates, and CV Info
   Can be edited directly or managed dynamically via admin.html (localStorage)
   ========================================================================== */

const defaultPortfolioData = {
    // ----------------------------------------------------------------------
    // 1. BLOG ARTICLES
    // ----------------------------------------------------------------------
    blogPosts: [
        {
            id: "welcome-to-my-blog",
            title: "Welcome to My Scientific Portfolio",
            slug: "welcome-to-my-blog",
            date: "2026-02-12",
            author: "Shad Khan",
            category: "General",
            readTime: "3 min read",
            summary: "An introduction to my scientific journey bridging the gap between biological sciences and computational analysis.",
            image: "img/protein_database.png",
            content: `
                <p>Welcome to my scientific space! As a Life Sciences student with a strong passion for computational biology, I created this portfolio to showcase my research, software projects, and insights in bioinformatics.</p>
                
                <h3>Why Computational Biology?</h3>
                <p>The convergence of modern biology and data science is transforming medicine and research. By writing algorithms to analyze genomic sequences, predict 3D protein structures, and automate laboratory data processing, we can accelerate discoveries that were impossible a decade ago.</p>
                
                <h3>What You Will Find Here</h3>
                <ul>
                    <li><strong>Bioinformatics Scripts:</strong> Python & R pipelines for sequence analysis.</li>
                    <li><strong>Lab Automation Tools:</strong> Software designed to simplify data entry from wet-lab assays.</li>
                    <li><strong>Research Insights:</strong> Deep dives into structural biology and machine learning in life sciences.</li>
                </ul>
            `
        },
        {
            id: "understanding-protein-structures",
            title: "Understanding Protein Structure Prediction & Folding",
            slug: "understanding-protein-structures",
            date: "2026-02-10",
            author: "Shad Khan",
            category: "Bioinformatics",
            readTime: "5 min read",
            summary: "A breakdown of how computational tools like AlphaFold are revolutionizing our understanding of protein folding.",
            image: "img/protein_database.png",
            content: `
                <p>Protein structure prediction has witnessed a revolutionary leap forward over recent years. Understanding 3D protein conformations is essential for drug discovery, enzyme design, and molecular biology.</p>
                
                <h3>The 50-Year Challenge</h3>
                <p>For over five decades, predicting how an amino acid sequence folds into a specific 3D shape was one of biology's greatest unsolved problems. Traditional experimental methods like X-ray crystallography and Cryo-EM are expensive and time-consuming.</p>
                
                <h3>Deep Learning in Structural Biology</h3>
                <p>Modern machine learning models leverage physical constraints and evolutionary patterns from sequence alignments to predict atomic structures with sub-angstrom accuracy.</p>
            `
        },
        {
            id: "python-pipelines-for-ngs",
            title: "Building Python Pipelines for Genomic Data Processing",
            slug: "python-pipelines-for-ngs",
            date: "2026-01-28",
            author: "Shad Khan",
            category: "Tutorials",
            readTime: "7 min read",
            summary: "Step-by-step guide to writing automated Python scripts for parsing FASTQ files and running variant calling workflows.",
            image: "img/glucose_estimator.png",
            content: `
                <p>Next-Generation Sequencing (NGS) produces gigabytes of raw sequence data. Efficient data processing requires robust, reproducible pipelines.</p>
                
                <h3>Key Steps in NGS Workflows</h3>
                <ol>
                    <li><strong>Quality Control:</strong> Evaluating read quality with FastQC and trimming low-quality bases.</li>
                    <li><strong>Alignment:</strong> Mapping reads to reference genomes using BWA or Bowtie2.</li>
                    <li><strong>Variant Calling:</strong> Identifying SNPs and indels using GATK or Samtools.</li>
                </ol>
            `
        }
    ],

    // ----------------------------------------------------------------------
    // 2. FEATURED PROJECTS
    // ----------------------------------------------------------------------
    projects: [
        {
            id: "glucose-estimator",
            title: "Glucose Estimator & Analyzer",
            category: "Data Analysis & Python",
            description: "Python-based analytical tool engineered for processing, visualizing, and estimating glucose concentrations from experimental biochemical assay datasets.",
            image: "img/glucose_estimator.png",
            demoUrl: "projects.html",
            githubUrl: "https://github.com/Shad921z",
            techStack: ["Python", "Pandas", "Matplotlib", "Flask"]
        },
        {
            id: "protein-database",
            title: "Protein Info Database",
            category: "Bioinformatics Database",
            description: "Comprehensive database application for querying, indexing, and analyzing structural protein metrics and functional biological properties.",
            image: "img/protein_database.png",
            demoUrl: "projects.html",
            githubUrl: "https://github.com/Shad921z",
            techStack: ["Python", "SQLite", "DBMS", "HTML/CSS"]
        },
        {
            id: "dna-alignment-tool",
            title: "DNA Sequence Alignment & Mutation Detector",
            category: "Genomics",
            description: "Lightweight algorithmic tool implementing Needleman-Wunsch & Smith-Waterman algorithms to align DNA sequences and highlight point mutations.",
            image: "img/protein_database.png",
            demoUrl: "projects.html",
            githubUrl: "https://github.com/Shad921z",
            techStack: ["Python", "Biopython", "Algorithms"]
        }
    ],

    // ----------------------------------------------------------------------
    // 3. CERTIFICATES & CREDENTIALS
    // ----------------------------------------------------------------------
    certificates: [
        {
            id: "cert-genomic-ds",
            title: "Genomic Data Science Specialization",
            issuer: "Johns Hopkins University",
            date: "2025",
            credentialUrl: "https://coursera.org",
            image: "img/protein_database.png",
            category: "Bioinformatics",
            skills: ["Python", "R", "Genomics", "Bioconductor"]
        },
        {
            id: "cert-python-ds",
            title: "Python for Data Science and AI",
            issuer: "IBM",
            date: "2024",
            credentialUrl: "https://coursera.org",
            image: "img/glucose_estimator.png",
            category: "Data Science",
            skills: ["Python", "Pandas", "NumPy", "Data Visualization"]
        },
        {
            id: "cert-molecular-bio",
            title: "Molecular Biology & Wet Lab Techniques",
            issuer: "Jamia Millia Islamia",
            date: "2024",
            credentialUrl: "#",
            image: "img/2v.png",
            category: "Laboratory",
            skills: ["PCR", "DNA Extraction", "Gel Electrophoresis"]
        }
    ],

    // ----------------------------------------------------------------------
    // 4. CV METADATA
    // ----------------------------------------------------------------------
    cvData: {
        fileUrl: "assets/cv.pdf",
        fileName: "Shad_Khan_CV.pdf",
        lastUpdated: "February 2026",
        summary: "Life Sciences student specializing in Computational Biology, Genomic Data Analysis, and Python Tool Development."
    }
};

// Data Store Manager: Loads from localStorage if present, otherwise uses default
class PortfolioDataManager {
    static STORAGE_KEY = 'shad_portfolio_data';

    static getData() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                return {
                    blogPosts: parsed.blogPosts || defaultPortfolioData.blogPosts,
                    projects: parsed.projects || defaultPortfolioData.projects,
                    certificates: parsed.certificates || defaultPortfolioData.certificates,
                    cvData: parsed.cvData || defaultPortfolioData.cvData
                };
            }
        } catch (e) {
            console.warn('Error reading from localStorage, using defaults:', e);
        }
        return defaultPortfolioData;
    }

    static saveData(data) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            return false;
        }
    }

    static resetData() {
        localStorage.removeItem(this.STORAGE_KEY);
        return defaultPortfolioData;
    }
}

// Global reference
window.PortfolioStore = PortfolioDataManager;
window.portfolioData = PortfolioDataManager.getData();
