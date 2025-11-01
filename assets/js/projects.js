// Global variables for project loading
let lastVisible = null;
let projectsLoaded = 0;
const PROJECTS_PER_LOAD = 6;

// Function to fetch and display projects from Firestore
async function fetchProjects(limit = null, loadMore = false) {
    try {
        const projectsContainer = document.getElementById('projects-container') || document.getElementById('featured-projects');
        
        if (!projectsContainer) {
            console.error('Projects container not found');
            return;
        }
        
        // Show loading spinner only on initial load
        if (!loadMore) {
            projectsContainer.innerHTML = `
                <div class="loading">
                    <div class="spinner"></div>
                </div>
            `;
        }
        
        let query = db.collection('projects').orderBy('timestamp', 'desc');
        
        // Apply limit if specified (for featured projects)
        if (limit) {
            query = query.limit(limit);
        } else if (loadMore && lastVisible) {
            // For load more functionality
            query = query.startAfter(lastVisible).limit(PROJECTS_PER_LOAD);
        } else if (!limit) {
            // Initial load
            query = query.limit(PROJECTS_PER_LOAD);
        }
        
        const snapshot = await query.get();
        
        if (snapshot.empty && !loadMore) {
            projectsContainer.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--text-secondary);">
                    <p>No projects found. Check back later!</p>
                </div>
            `;
            return;
        }
        
        if (snapshot.empty && loadMore) {
            // No more projects to load
            const loadMoreBtn = document.getElementById('load-more-projects');
            if (loadMoreBtn) {
                loadMoreBtn.style.display = 'none';
            }
            return;
        }
        
        // Clear loading spinner on initial load
        if (!loadMore) {
            projectsContainer.innerHTML = '';
        }
        
        // Trigger animation after content is loaded
        setTimeout(() => {
            projectsContainer.classList.add('animate');
        }, 100);
        
        // Update lastVisible for pagination
        lastVisible = snapshot.docs[snapshot.docs.length - 1];
        
        // Display projects
        let index = projectsLoaded;
        snapshot.forEach(doc => {
            const project = doc.data();
            const projectCard = createProjectCard(project, index);
            projectsContainer.appendChild(projectCard);
            index++;
        });
        
        projectsLoaded = index;
        
        // Show/hide load more button
        const loadMoreBtn = document.getElementById('load-more-projects');
        if (loadMoreBtn && !limit) {
            if (snapshot.docs.length < PROJECTS_PER_LOAD) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'inline-flex';
            }
        }
        
    } catch (error) {
        console.error('Error fetching projects:', error);
        const projectsContainer = document.getElementById('projects-container') || document.getElementById('featured-projects');
        
        if (projectsContainer && !loadMore) {
            projectsContainer.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #e74c3c;">
                    <p>Error loading projects. Please try again later.</p>
                </div>
            `;
        }
    }
}

// Function to create a project card element
function createProjectCard(project, index = 0) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    // Add featured class to first project
    if (index === 0) {
        card.classList.add('featured');
    }
    
    // Set default values if fields are missing
    const title = project.title || 'Untitled Project';
    const description = project.description || 'No description available.';
    const image = project.image || 'assets/images/placeholder-project.jpg';
    const link = project.link || '#';
    const category = project.category || 'Web Development';
    const tech = project.tech || ['React', 'Node.js', 'MongoDB'];
    const github = project.github || '#';
    const platform = project.platform || 'web'; // 'web', 'android', 'both'
    
    // Create tech tags
    const techTags = tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
    
    // Determine platform icon and text
    let platformIcon = 'fas fa-globe';
    let platformText = 'Web App';
    if (platform === 'android') {
        platformIcon = 'fab fa-android';
        platformText = 'Android App';
    } else if (platform === 'both') {
        platformIcon = 'fas fa-mobile-alt';
        platformText = 'Mobile & Web';
    }
    
    card.innerHTML = `
        <div class="project-image-container">
            <img src="${image}" alt="${title}" class="project-image" onerror="this.src='assets/images/placeholder-project.jpg'">
            <div class="project-overlay">
                <div class="project-overlay-content">
                    <h4>${title}</h4>
                    <p>Click to explore this project</p>
                </div>
            </div>
        </div>
        <div class="project-content">
            <div class="project-header">
                <span class="project-category">${category}</span>
                <span class="project-platform">
                    <i class="${platformIcon}"></i>
                    ${platformText}
                </span>
            </div>
            <h3>${title}</h3>
            <p>${description}</p>
            <div class="project-tech">
                ${techTags}
            </div>
            <div class="project-links">
                <a href="${link}" target="_blank" rel="noopener noreferrer" class="project-link">
                    <i class="fas fa-external-link-alt"></i>
                    ${platform === 'android' ? 'View App' : 'Live Demo'}
                </a>
                <a href="${github}" target="_blank" rel="noopener noreferrer" class="project-link secondary">
                    <i class="fab fa-github"></i>
                    Code
                </a>
            </div>
            ${index === 0 ? `
            <div class="project-stats">
                <div class="project-stat">
                    <span class="project-stat-number">100+</span>
                    <span class="project-stat-label">Users</span>
                </div>
                <div class="project-stat">
                    <span class="project-stat-number">4.9</span>
                    <span class="project-stat-label">Rating</span>
                </div>
                <div class="project-stat">
                    <span class="project-stat-number">2024</span>
                    <span class="project-stat-label">Year</span>
                </div>
            </div>
            ` : ''}
        </div>
    `;
    
    return card;
}

// Function to fetch and display blog posts from Firestore
async function fetchBlogPosts(limit = null) {
    try {
        const blogContainer = document.getElementById('blog-container');
        
        if (!blogContainer) {
            console.error('Blog container not found');
            return;
        }
        
        // Show loading spinner
        blogContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
            </div>
        `;
        
        let query = db.collection('blogs').orderBy('date', 'desc');
        
        // Apply limit if specified
        if (limit) {
            query = query.limit(limit);
        }
        
        const snapshot = await query.get();
        
        if (snapshot.empty) {
            blogContainer.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <p>No blog posts found. Check back later!</p>
                </div>
            `;
            return;
        }
        
        // Clear loading spinner
        blogContainer.innerHTML = '';
        
        // Display blog posts
        snapshot.forEach(doc => {
            const post = doc.data();
            const blogCard = createBlogCard(post);
            blogContainer.appendChild(blogCard);
        });
        
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        const blogContainer = document.getElementById('blog-container');
        
        if (blogContainer) {
            blogContainer.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #e74c3c;">
                    <p>Error loading blog posts. Please try again later.</p>
                </div>
            `;
        }
    }
}

// Function to create a blog card element
function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    // Set default values if fields are missing
    const title = post.title || 'Untitled Post';
    const content = post.content || 'No content available.';
    const date = post.date ? new Date(post.date).toLocaleDateString() : 'No date';
    
    // Truncate content for preview
    const truncatedContent = content.length > 150 ? content.substring(0, 150) + '...' : content;
    
    card.innerHTML = `
        <div class="blog-content">
            <h3>${title}</h3>
            <div class="blog-date">${date}</div>
            <p>${truncatedContent}</p>
        </div>
    `;
    
    return card;
}

// Sample blog posts data
const sampleBlogPosts = [
    {
        title: "Building Modern Web Applications with React",
        content: "Learn how to create scalable and maintainable web applications using React, including best practices for state management, component design, and performance optimization.",
        date: new Date('2024-01-15')
    },
    {
        title: "Mobile App Development with Flutter",
        content: "Discover the power of Flutter for cross-platform mobile development. This comprehensive guide covers everything from setup to deployment.",
        date: new Date('2024-01-10')
    },
    {
        title: "Cloud Architecture Best Practices",
        content: "Explore modern cloud architecture patterns and learn how to design scalable, secure, and cost-effective cloud solutions for your applications.",
        date: new Date('2024-01-05')
    }
];

// Function to load sample blog posts
function loadSampleBlogPosts() {
    const blogContainer = document.getElementById('blog-container');
    if (!blogContainer) return;
    
    // Clear loading spinner
    blogContainer.innerHTML = '';
    
    // Display blog posts
    sampleBlogPosts.forEach(post => {
        const blogCard = createBlogCard(post);
        blogContainer.appendChild(blogCard);
    });
    
    // Trigger animation
    setTimeout(() => {
        blogContainer.classList.add('animate');
    }, 100);
}

// Load More Projects Functionality
function initLoadMoreProjects() {
    const loadMoreBtn = document.getElementById('load-more-projects');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            
            // Load more sample projects
            setTimeout(() => {
                const projectsContainer = document.getElementById('projects-container');
                const currentProjects = projectsContainer.children.length;
                const remainingProjects = sampleProjects.slice(currentProjects, currentProjects + 6);
                
                remainingProjects.forEach((project, index) => {
                    const projectCard = createProjectCard(project, currentProjects + index);
                    projectsContainer.appendChild(projectCard);
                });
                
                // Hide button if no more projects
                if (currentProjects + remainingProjects.length >= sampleProjects.length) {
                    this.style.display = 'none';
                }
            
            this.disabled = false;
            this.innerHTML = '<i class="fas fa-plus"></i> Load More Projects';
            }, 500);
        });
    }
}

// Sample projects data (for demonstration)
const sampleProjects = [
    {
        title: "PicPulse - Photo Gallery App",
        description: "A modern photo gallery and wallpaper app with advanced search, favorites, and social sharing features. Users can upload, organize, and share their photography with a beautiful, intuitive interface.",
        category: "Mobile App",
        platform: "android",
        tech: ["React Native", "Firebase", "Image Processing", "Social Media APIs"],
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photography Portfolio Platform",
        description: "A comprehensive photography showcase platform with advanced gallery management, client booking, and portfolio sharing capabilities. Features watermark protection and high-resolution image handling.",
        category: "Web Development",
        platform: "web",
        tech: ["React", "Node.js", "AWS S3", "Stripe", "Image Optimization"],
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Social Media Photo Sharing",
        description: "A social platform for photographers to share their work, discover new content, and connect with other artists. Features advanced tagging, search, and community features.",
        category: "Social Media",
        platform: "both",
        tech: ["Vue.js", "Node.js", "MongoDB", "Socket.io", "Cloud Storage"],
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photo Editing & Management Suite",
        description: "Professional photo editing tools with cloud storage, batch processing, and advanced filters. Includes AI-powered enhancement and automated organization features.",
        category: "Photo Editing",
        platform: "web",
        tech: ["React", "Canvas API", "WebGL", "AWS", "Machine Learning"],
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Mobile Photography App",
        description: "Feature-rich mobile photography app with real-time filters, social sharing, and professional editing tools. Optimized for mobile performance and user experience.",
        category: "Mobile App",
        platform: "android",
        tech: ["Flutter", "Camera API", "Image Processing", "Firebase", "Material Design"],
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Digital Asset Management System",
        description: "Enterprise-grade digital asset management platform for photographers and creative agencies. Features advanced search, metadata management, and client collaboration tools.",
        category: "Enterprise",
        platform: "web",
        tech: ["Angular", "Node.js", "PostgreSQL", "Elasticsearch", "CDN"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photo Marketplace Platform",
        description: "Online marketplace for photographers to sell their work and for clients to discover and purchase high-quality images. Includes licensing management and payment processing.",
        category: "E-Commerce",
        platform: "web",
        tech: ["React", "Node.js", "Stripe", "MongoDB", "Image Watermarking"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Wedding Photography Booking System",
        description: "Specialized platform for wedding photographers to manage bookings, client galleries, and payments. Features timeline management and client communication tools.",
        category: "Business",
        platform: "both",
        tech: ["React Native", "Node.js", "MySQL", "Calendar API", "Payment Gateway"],
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photo Backup & Sync Service",
        description: "Cloud-based photo backup and synchronization service with automatic organization, duplicate detection, and cross-device access. Features advanced privacy controls.",
        category: "Cloud Services",
        platform: "both",
        tech: ["React Native", "AWS S3", "Lambda", "DynamoDB", "Image Recognition"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photography Learning Platform",
        description: "Educational platform for photography enthusiasts with courses, tutorials, and community features. Includes photo critique tools and progress tracking.",
        category: "Education",
        platform: "web",
        tech: ["Vue.js", "Node.js", "MongoDB", "Video Streaming", "Community Features"],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Event Photography Management",
        description: "Comprehensive event photography management system with client galleries, real-time sharing, and automated delivery. Features event timeline and team coordination tools.",
        category: "Event Management",
        platform: "both",
        tech: ["React Native", "Node.js", "Real-time Updates", "Cloud Storage", "QR Codes"],
        image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photo Printing & Fulfillment",
        description: "End-to-end photo printing and fulfillment platform with automated order processing, quality control, and shipping management. Integrates with major printing services.",
        category: "E-Commerce",
        platform: "web",
        tech: ["React", "Node.js", "Print API", "Inventory Management", "Shipping Integration"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "AI-Powered Photo Organization",
        description: "Intelligent photo organization system using machine learning to automatically tag, categorize, and organize photos. Features face recognition and location-based grouping.",
        category: "AI/ML",
        platform: "web",
        tech: ["React", "Python", "TensorFlow", "Computer Vision", "AWS"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Photography Studio Management",
        description: "Complete studio management solution for photography businesses with client management, scheduling, invoicing, and gallery delivery. Features CRM integration and analytics.",
        category: "Business Management",
        platform: "web",
        tech: ["Angular", "Node.js", "PostgreSQL", "Calendar Integration", "Analytics"],
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    },
    {
        title: "Mobile Photo Collage Maker",
        description: "Creative mobile app for creating stunning photo collages with templates, filters, and sharing features. Optimized for social media content creation.",
        category: "Creative Tools",
        platform: "android",
        tech: ["Flutter", "Image Processing", "Social Media APIs", "Template Engine", "Cloud Storage"],
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop&crop=center",
        link: "#",
        github: "#"
    }
];

// Function to load sample projects when Firestore is not available
function loadSampleProjects(container, limit = null) {
    const projectsToShow = limit ? sampleProjects.slice(0, limit) : sampleProjects;
    
    container.innerHTML = '';
    
    projectsToShow.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        container.appendChild(projectCard);
    });
    
    // Trigger animation after content is loaded
    setTimeout(() => {
        container.classList.add('animate');
    }, 100);
    
    // Show load more button if needed
    const loadMoreBtn = document.getElementById('load-more-projects');
    if (loadMoreBtn && !limit) {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Initialize projects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the projects page
    if (document.getElementById('projects-container')) {
        // Use sample data directly (no Firebase)
            loadSampleProjects(document.getElementById('projects-container'));
        initLoadMoreProjects();
    }
    
    // Check if we're on the homepage and need featured projects (limit to 3)
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer && (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname === '')) {
        // For homepage, show only 3 featured projects
        loadSampleProjects(projectsContainer, 3);
    }
    
    // Check if we're on the blog page
    if (document.getElementById('blog-container')) {
        // Use sample blog data directly (no Firebase)
        loadSampleBlogPosts();
    }
});
