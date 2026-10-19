// Navbar Scroll Effect & Active Nav Link Highlighter
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    let currentSection = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
            currentSection = section.getAttribute('id');
        }
    });

    if (currentSection) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
});

// Scroll Reveal Animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// Smooth Scroll for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Web3Forms Feedback
const contactForm = document.getElementById('portfolio-contact');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Sending...';
        btn.disabled = true;

        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            if (response.status === 200) {
                btn.innerHTML = 'Sent Successfully! &check;';
                btn.style.backgroundColor = '#10b981';
                contactForm.reset();
            } else {
                btn.innerHTML = 'Error sending message';
                btn.style.backgroundColor = '#ef4444';
            }
        })
        .catch(() => {
            btn.innerHTML = 'Error sending message';
            btn.style.backgroundColor = '#ef4444';
        })
        .finally(() => {
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 3500);
        });
    });
}

// Project Details & Modal Data
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-modal');

const projectData = {
    ems: {
        title: "Employee Management System",
        images: [
            "assets/img/ems-dashboard.png",
            "assets/img/ems-employees.png",
            "assets/img/ems-daily-attendance.png"
        ],
        desc: "A desktop application engineered with C# and Microsoft SQL Server to manage employee records, organizational departments, and daily attendance tracking. Created for streamlined corporate administration and automated logging."
    },
    ewabb: {
        title: "EWABB Financial Management System",
        images: [
            "assets/img/ewabb-admin-dashboard.png",
            "assets/img/ewabb-admin-loans.png",
            "assets/img/ewabb-admin-financial-reports.png"
        ],
        desc: "A comprehensive web-based platform with predictive forecasting for managing financial operations. The system simplifies and organizes tracking of member savings, loan applications, and investment portfolios while reducing manual reconciliation errors, enhancing transparency, and providing accessible financial reporting."
    },
    rpts: {
        title: "Regional Project Tracking System",
        images: [
            "assets/img/rpts-landing.png",
            "assets/img/rpts-charts.png",
            "assets/img/rpts-projects.png"
        ],
        desc: [
            "The Regional Project Tracking System (RPTS) is a centralized database containing priority programs, activities, and projects (PAPs) of regional line agencies, government-owned corporations, and state universities in the Bicol region under the Regional Development Investment Program (RDIP).",
            "It facilitates end-to-end monitoring and status updates of PAPs, automatically generating investment programming documents, RDC-endorsed project reports, and district-level project breakdowns."
        ]
    },
    restaurant: {
        title: "Restaurant Management System",
        images: [
            "assets/img/resto-admin-dashboard.png",
            "assets/img/resto-admin-menu.png",
            "assets/img/resto-qr-ordering.png",
            "assets/img/resto-waiter-ordering.png",
            "assets/img/resto-kitchen-orders.png",
            "assets/img/resto-cashier-payments.png"
        ],
        demoUrl: "https://restaurant-system-dusky.vercel.app/",
        desc: [
            "A full-stack restaurant operations platform built with React and Node.js. It features live order routing where kitchen staff receive real-time tickets as orders are placed directly by customers via table QR codes or entered by waitstaff.",
            "Features comprehensive role-based access control with dedicated portals for admins, cashiers, waitstaff, and kitchen teams, including visual floor plan reservation management, menu availability toggling, and business analytics dashboards."
        ]
    }
};

function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    const imagesHtml = data.images.map(img => `<img src="${img}" alt="${data.title}">`).join('');
    const dotsHtml = data.images.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('');
    const descHtml = (Array.isArray(data.desc) ? data.desc : [data.desc])
        .map(para => `<p style="margin-bottom: 1rem;">${para}</p>`)
        .join('');

    const demoButtonHtml = data.demoUrl 
        ? `<div style="margin-top: 1.5rem;"><a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Demo ↗</a></div>`
        : '';

    modalBody.innerHTML = `
        <div class="modal-body-content">
            <h2>${data.title}</h2>
            <div>${descHtml}</div>
            
            <div class="modal-slider">
                <div class="slider-track">
                    ${imagesHtml}
                </div>
            </div>
            <div class="slider-dots">
                ${dotsHtml}
            </div>

            ${demoButtonHtml}
        </div>
    `;

    // Slider logic
    const slider = modalBody.querySelector('.modal-slider');
    const dots = modalBody.querySelectorAll('.dot');

    const updateDots = (index) => {
        dots.forEach(d => d.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
    };

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            slider.scrollTo({
                left: index * slider.offsetWidth,
                behavior: 'smooth'
            });
        });
    });

    slider.addEventListener('scroll', () => {
        const index = Math.round(slider.scrollLeft / slider.offsetWidth);
        updateDots(index);
    });

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Project Card Event Listeners
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // If clicking on the external live demo link, let default link action proceed
        if (e.target.closest('.live-demo-link')) {
            return;
        }
        const projectId = card.getAttribute('data-project');
        openProjectModal(projectId);
    });

    // Support keyboard enter / spacebar
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const projectId = card.getAttribute('data-project');
            openProjectModal(projectId);
        }
    });
});

if (closeBtn) {
    closeBtn.addEventListener('click', closeProjectModal);
}

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeProjectModal();
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeProjectModal();
    }
});
