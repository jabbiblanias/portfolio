// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animations
const observerOptions = {
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// Smooth Scroll for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Form Feedback
const contactForm = document.getElementById('portfolio-contact');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            if (response.status == 200) {
                btn.innerText = 'Sent Successfully!';
                btn.style.background = '#10b981'; // Green feedback
                contactForm.reset();
            } else {
                btn.innerText = 'Error sending message';
                btn.style.background = '#ef4444'; // Red feedback
            }
        })
        .catch(error => {
            btn.innerText = 'Error sending message';
            btn.style.background = '#ef4444'; 
        })
        .finally(() => {
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        });
    });
}

// View All Projects Logic
const viewAllBtn = document.getElementById('view-all-projects-btn');
const projectCards = document.querySelectorAll('.project-card');

if (viewAllBtn && projectCards.length > 3) {
    // Hide projects beyond the first 3 initially
    for (let i = 3; i < projectCards.length; i++) {
        projectCards[i].classList.add('hidden-project');
    }

    viewAllBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isHidden = projectCards[3].classList.contains('hidden-project');
        
        for (let i = 3; i < projectCards.length; i++) {
            if (isHidden) {
                projectCards[i].classList.remove('hidden-project');
                // Ensure reveal animation triggers if scrolled into view
                projectCards[i].classList.add('active'); 
            } else {
                projectCards[i].classList.add('hidden-project');
            }
        }

        viewAllBtn.innerText = isHidden ? 'Show Less' : 'View All Projects';
    });
}

// Project Modal Logic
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
        desc: "A simple application made when I was in 3rd year college for semester project. It was developed using C# and SQL Server. It is a desktop application that is used to manage employee information and monitor their attendance."
    },
    ewabb: {
        title: "EWABB Financial Management System",
        images: [
            "assets/img/ewabb-admin-dashboard.png",
            "assets/img/ewabb-admin-loans.png",
            "assets/img/ewabb-admin-financial-reports.png"
        ],
        desc: "A web-based system for managing financial information and monitoring transactions. The primary objective of EWABB Financial Management System with Forecasting is to provide a reliable and efficient platform that simplifies and organizes financial tasks such as tracking savings, loans, and investments while reducing errors, enhancing transparency, and supporting the organization’s growth through accurate, timely, and accessible financial information."
    },
    rpts: {
        title: "Regional Project Tracking System",
        images: ["assets/img/rpts-landing.png", "assets/img/rpts-charts.png", "assets/img/rpts-projects.png"],
        desc: [
            "The Regional Project Tracking System (RPTS) is a system database containing the priority programs, activities, and projects (PAPs) of regional line agencies, government owned and controlled corporations, and state universities and colleges in the Bicol region that are included in the Regional Development Investment Program (RDIP) 2023-2028.",
            "It is being developed to facilitate the tracking and updating of PAPs and can generate reports as well as investment programming-related documents such as the RDIP, status of RDC-endorsed projects, and list of projects per province/district/city/municipality, among others."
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
        desc: [
            "The Restaurant Management System is a full-stack web application built with React and Node.js that streamlines end-to-end restaurant operations. It features a robust real-time order tracking pipeline where kitchen staff receive live updates as orders are placed directly by customers via table-specific QR codes or entered by staff — seamlessly routing tickets from pending to ready and eliminating manual coordination errors.",
            "What sets this system apart is its comprehensive role-based access control with dedicated, secure portals for administrators, cashiers, waiters, and kitchen staff. Admins can dynamically manage menu items with live availability toggles and configure system settings, while the interactive reservation module lets staff manage seating through a visual floor plan. The system is rounded out with a streamlined checkout process for cashiers and a sales analytics dashboard with chart-based reporting to help restaurant owners make data-driven decisions."
        ]
    }
};

document.querySelectorAll('.learn-more-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const projectCard = e.target.closest('.project-card');
        const projectId = projectCard.getAttribute('data-project');
        const data = projectData[projectId];

        if (data) {
            const imagesHtml = data.images.map(img => `<img src="${img}" alt="${data.title}">`).join('');
            const dotsHtml = data.images.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('');

            const descHtml = (Array.isArray(data.desc) ? data.desc : [data.desc])
                .map(para => `<p style="margin-bottom: 1rem;">${para}</p>`)
                .join('');

            modalBody.innerHTML = `
                <div class="modal-body-content">
                    <h2 style="margin-bottom: 1rem;">${data.title}</h2>
                    <div style="margin-bottom: 2rem;">${descHtml}</div>
                    
                    <div class="modal-slider">
                        <div class="slider-track">
                            ${imagesHtml}
                        </div>
                    </div>
                    <div class="slider-dots">
                        ${dotsHtml}
                    </div>
                </div>
            `;

            // Slider Logic
            const slider = modalBody.querySelector('.modal-slider');
            const dots = modalBody.querySelectorAll('.dot');

            const updateDots = (index) => {
                dots.forEach(d => d.classList.remove('active'));
                if (dots[index]) dots[index].classList.add('active');
            };

            // Dot clicks to scroll
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.getAttribute('data-index'));
                    slider.scrollTo({
                        left: index * slider.offsetWidth,
                        behavior: 'smooth'
                    });
                });
            });

            // Sync dots on scroll
            slider.addEventListener('scroll', () => {
                const index = Math.round(slider.scrollLeft / slider.offsetWidth);
                updateDots(index);
            });

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});
