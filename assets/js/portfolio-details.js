/**
 * Portfolio Details Handler
 * Dynamically loads portfolio project details based on URL parameters
 */

(function () {
    'use strict';

    // Get project ID from URL parameters or path
    function getProjectId() {
        // First try to get from query parameters (for static hosting)
        const urlParams = new URLSearchParams(window.location.search);
        const queryProject = urlParams.get('project') || urlParams.get('id');

        if (queryProject) {
            console.log('Project ID from query:', queryProject);
            return queryProject;
        }

        // Then try to get from path-based URL (e.g., /data-c, /timetable-ai)
        const path = window.location.pathname;
        const projectMatch = path.match(/^\/([^\/]+)$/);

        if (projectMatch) {
            const projectId = projectMatch[1];
            // Check if it's a valid project ID
            const validProjects = ['data-c', 'timetable-ai', 'logistics-erp', 'macrocare', 'hayah-caravan', 'i2-operators', 'pikaboom', 'match-ai'];
            if (validProjects.includes(projectId)) {
                console.log('Project ID from path:', projectId);
                return projectId;
            }
        }

        // Try to get from hash (for SPA-style routing)
        const hash = window.location.hash;
        const hashMatch = hash.match(/#\/([^\/]+)/);

        if (hashMatch) {
            const projectId = hashMatch[1];
            const validProjects = ['data-c', 'timetable-ai', 'logistics-erp', 'macrocare', 'hayah-caravan', 'i2-operators', 'pikaboom', 'match-ai'];
            if (validProjects.includes(projectId)) {
                console.log('Project ID from hash:', projectId);
                return projectId;
            }
        }

        console.log('No project ID found');
        return null;
    }

    // Load portfolio project data
    function loadPortfolioProject() {
        const projectId = getProjectId();

        // Debug logging
        console.log('Portfolio Details JS Loaded');
        console.log('Current URL:', window.location.href);
        console.log('Pathname:', window.location.pathname);
        console.log('Search:', window.location.search);
        console.log('Hash:', window.location.hash);
        console.log('Project ID:', projectId);
        console.log('Portfolio Data Available:', typeof window.portfolioData !== 'undefined');
        console.log('Portfolio Data Keys:', window.portfolioData ? Object.keys(window.portfolioData) : 'Not loaded');

        if (!projectId) {
            console.log('No project ID found, redirecting to portfolio section');
            // Redirect to portfolio section if no project ID
            window.location.href = 'index.html#portfolio';
            return;
        }

        console.log('Found project ID:', projectId);

        // Wait for portfolio data to be loaded (with timeout)
        if (typeof window.portfolioData === 'undefined') {
            console.log('Portfolio data not loaded yet, waiting...');
            // Add a timeout to prevent infinite waiting
            if (!window.portfolioDataTimeout) {
                window.portfolioDataTimeout = setTimeout(() => {
                    console.log('Portfolio data loading timeout, redirecting to portfolio section');
                    window.location.href = 'index.html#portfolio';
                }, 5000); // 5 second timeout
            }
            setTimeout(loadPortfolioProject, 100);
            return;
        }

        // Clear timeout if data is loaded
        if (window.portfolioDataTimeout) {
            clearTimeout(window.portfolioDataTimeout);
            window.portfolioDataTimeout = null;
        }

        const project = window.portfolioData[projectId];

        if (!project) {
            // Redirect to portfolio section if project not found
            window.location.href = 'index.html#portfolio';
            return;
        }

        // Update page title
        document.title = `${project.title} - Abdallah Awwad Portfolio`;
        document.getElementById('page-title').textContent = `${project.title} - Abdallah Awwad Portfolio`;

        // Update page content
        updatePageContent(project);
    }

    // Update page content with project data
    function updatePageContent(project) {
        // Update title
        document.getElementById('project-title').textContent = project.title;
        document.getElementById('breadcrumb-current').textContent = project.title;

        // Update project info
        const projectInfo = document.getElementById('project-info');
        projectInfo.innerHTML = `
      <li><strong>Category</strong>: ${project.category}</li>
      <li><strong>Technologies</strong>: ${project.technologies}</li>
      <li><strong>Project Date</strong>: ${project.projectDate}</li>
      <li><strong>Role</strong>: ${project.role}</li>
      <li><strong>Team Size</strong>: ${project.teamSize}</li>
      <li><strong>Company</strong>: ${project.company}</li>
      ${project.website && project.website !== '#' ? `<li><strong>Website</strong>: <a href="${project.website}" target="_blank">${project.website}</a></li>` : ''}
    `;

        // Update description
        document.getElementById('project-description-title').textContent = project.title;
        document.getElementById('project-description').textContent = project.description;

        // Update features
        const featuresList = document.getElementById('project-features');
        featuresList.innerHTML = project.features.map(feature => `<li>${feature}</li>`).join('');

        // Update technologies (split into two columns)
        const technologiesLeft = document.getElementById('technologies-left');
        const technologiesRight = document.getElementById('technologies-right');
        const midPoint = Math.ceil(project.technologies.length / 2);

        technologiesLeft.innerHTML = project.technologies.slice(0, midPoint).map(tech => `<li>${tech}</li>`).join('');
        technologiesRight.innerHTML = project.technologies.slice(midPoint).map(tech => `<li>${tech}</li>`).join('');

        // Update impact
        document.getElementById('project-impact').textContent = project.impact;

        // Update recognition if available
        if (project.recognition) {
            const recognitionDiv = document.getElementById('project-recognition');
            const recognitionText = document.getElementById('recognition-text');
            recognitionDiv.style.display = 'block';

            if (project.linkedinPost) {
                recognitionText.innerHTML = `${project.recognition} <a href="${project.linkedinPost}" target="_blank">View LinkedIn Post</a>`;
            } else {
                recognitionText.textContent = project.recognition;
            }
        }

        // Update images
        updatePortfolioImages(project);

        // Initialize AOS after content is loaded
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 600,
                easing: 'ease-in-out',
                once: true,
                mirror: false
            });
        }
    }

    // Update portfolio images in swiper
    function updatePortfolioImages(project) {
        const swiperWrapper = document.getElementById('swiper-wrapper');

        if (project.images && project.images.length > 0) {
            swiperWrapper.innerHTML = project.images.map((image, index) => `
        <div class="swiper-slide">
          <img src="${image}" alt="${project.altTexts[index] || project.title}">
        </div>
      `).join('');
        } else {
            // Fallback if no images
            swiperWrapper.innerHTML = `
        <div class="swiper-slide">
          <img src="assets/img/portfolio/product-1.jpg" alt="${project.title}">
        </div>
      `;
        }

        // Reinitialize swiper after content update
        setTimeout(() => {
            if (typeof Swiper !== 'undefined') {
                // Destroy existing swiper if it exists
                const existingSwiper = document.querySelector('.portfolio-details-slider').swiper;
                if (existingSwiper) {
                    existingSwiper.destroy(true, true);
                }

                // Initialize new swiper
                const swiperConfig = JSON.parse(document.querySelector('.swiper-config').innerHTML.trim());
                new Swiper('.portfolio-details-slider', swiperConfig);
            }
        }, 100);
    }

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', function () {
        loadPortfolioProject();
    });

    // Handle browser back/forward navigation
    window.addEventListener('popstate', function () {
        loadPortfolioProject();
    });

})();
