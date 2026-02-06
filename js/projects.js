// ===== PROJECTS FILTERING =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            const categories = card.getAttribute('data-category').split(' ');
            
            if (filterValue === 'all' || categories.includes(filterValue)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== PROJECT CARD ANIMATIONS =====
const animateProjectCards = () => {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
};

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', animateProjectCards);

// ===== PROJECT MODAL (Optional - for detailed project views) =====
const createProjectModal = () => {
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        z-index: 9999;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        overflow: auto;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.cssText = `
        background-color: white;
        margin: 5% auto;
        padding: 30px;
        border-radius: 12px;
        width: 90%;
        max-width: 900px;
        position: relative;
        animation: slideDown 0.3s ease;
    `;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.className = 'close-modal';
    closeBtn.style.cssText = `
        position: absolute;
        right: 20px;
        top: 15px;
        font-size: 35px;
        font-weight: bold;
        color: #aaa;
        cursor: pointer;
        transition: color 0.3s ease;
    `;
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = '#000';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = '#aaa';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    return { modal, modalContent };
};

// Initialize modal
const { modal, modalContent } = createProjectModal();

// Add click event to project cards for modal view
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't open modal if clicking on external links
        if (e.target.closest('.btn-icon')) {
            return;
        }
        
        const projectTitle = card.querySelector('h3').textContent;
        const projectDescription = card.querySelector('p').textContent;
        const projectTags = Array.from(card.querySelectorAll('.project-tags span'))
            .map(tag => tag.textContent);
        
        // Clear previous content
        const existingContent = modalContent.querySelector('.project-details');
        if (existingContent) {
            existingContent.remove();
        }
        
        // Create new content
        const projectDetails = document.createElement('div');
        projectDetails.className = 'project-details';
        projectDetails.innerHTML = `
            <h2 style="margin-bottom: 20px; color: #1f2937;">${projectTitle}</h2>
            <p style="color: #6b7280; line-height: 1.8; margin-bottom: 20px;">${projectDescription}</p>
            <div style="margin-bottom: 20px;">
                <h3 style="margin-bottom: 10px; color: #1f2937;">Technologies Used:</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${projectTags.map(tag => `
                        <span style="padding: 8px 16px; background: #f9fafb; border-radius: 20px; 
                                     color: #6366f1; font-weight: 500;">${tag}</span>
                    `).join('')}
                </div>
            </div>
            <div style="margin-bottom: 20px;">
                <h3 style="margin-bottom: 10px; color: #1f2937;">Project Details:</h3>
                <ul style="color: #6b7280; line-height: 1.8; padding-left: 20px;">
                    <li>Developed using modern best practices and design patterns</li>
                    <li>Fully responsive and optimized for all devices</li>
                    <li>Implemented with clean, maintainable code</li>
                    <li>Tested across multiple browsers and platforms</li>
                </ul>
            </div>
            <div style="display: flex; gap: 15px; margin-top: 30px;">
                <a href="#" style="padding: 12px 30px; background: linear-gradient(135deg, #6366f1, #8b5cf6); 
                                   color: white; border-radius: 8px; text-decoration: none; font-weight: 600;
                                   display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fas fa-external-link-alt"></i> View Live
                </a>
                <a href="#" style="padding: 12px 30px; background: white; color: #6366f1; 
                                   border: 2px solid #6366f1; border-radius: 8px; text-decoration: none; 
                                   font-weight: 600; display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fab fa-github"></i> View Code
                </a>
            </div>
        `;
        
        // Add close button back and append new content
        const closeBtn = modalContent.querySelector('.close-modal');
        modalContent.appendChild(projectDetails);
        modalContent.appendChild(closeBtn);
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// ===== PROJECT SEARCH FUNCTIONALITY =====
const createSearchBar = () => {
    const searchContainer = document.querySelector('.projects-filter .container');
    if (!searchContainer) return;
    
    const searchBar = document.createElement('input');
    searchBar.type = 'text';
    searchBar.placeholder = 'Search projects...';
    searchBar.className = 'project-search';
    searchBar.style.cssText = `
        width: 100%;
        max-width: 400px;
        padding: 12px 20px;
        margin: 0 auto 20px;
        display: block;
        border: 2px solid #e5e7eb;
        border-radius: 25px;
        font-size: 1rem;
        transition: all 0.3s ease;
    `;
    
    searchBar.addEventListener('focus', () => {
        searchBar.style.borderColor = '#6366f1';
        searchBar.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
    });
    
    searchBar.addEventListener('blur', () => {
        searchBar.style.borderColor = '#e5e7eb';
        searchBar.style.boxShadow = 'none';
    });
    
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        projectCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const tags = Array.from(card.querySelectorAll('.project-tags span'))
                .map(tag => tag.textContent.toLowerCase())
                .join(' ');
            
            const matchesSearch = title.includes(searchTerm) || 
                                 description.includes(searchTerm) || 
                                 tags.includes(searchTerm);
            
            if (matchesSearch) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
    
    searchContainer.insertBefore(searchBar, searchContainer.firstChild);
};

// Initialize search bar
createSearchBar();

// ===== PROJECT COUNTER =====
const updateProjectCount = () => {
    const visibleProjects = Array.from(projectCards).filter(
        card => card.style.display !== 'none'
    ).length;
    
    let counter = document.querySelector('.project-counter');
    if (!counter) {
        counter = document.createElement('p');
        counter.className = 'project-counter';
        counter.style.cssText = `
            text-align: center;
            color: #6b7280;
            font-size: 1rem;
            margin-bottom: 30px;
        `;
        const container = document.querySelector('.all-projects .container');
        if (container) {
            container.insertBefore(counter, container.querySelector('.projects-grid'));
        }
    }
    
    counter.textContent = `Showing ${visibleProjects} of ${projectCards.length} projects`;
};

// Update count initially and on filter change
updateProjectCount();
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        setTimeout(updateProjectCount, 400);
    });
});
