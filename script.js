// --- MDS STUDIO: PROJECT 036 CORE ENGINE ---

// 1. Initialize Chart.js
const initChart = () => {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(188, 156, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(188, 156, 255, 0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                data: [12, 19, 14, 25, 22, 32],
                borderColor: '#bc9cff',
                backgroundColor: gradient,
                borderWidth: 4,
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } },
                x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.3)' } }
            }
        }
    });
};

// 2. GSAP Magnetic & Tilt Interaction
const initInteractions = () => {
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // Header Parallax
        gsap.to(".hero-section h1", {
            x: (clientX - centerX) * 0.015,
            y: (clientY - centerY) * 0.015,
            duration: 1.5,
            ease: "power2.out"
        });

        // 3D Card Tilt
        const cards = document.querySelectorAll('.magnetic-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = clientX - (rect.left + rect.width / 2);
            const y = clientY - (rect.top + rect.height / 2);

            gsap.to(card, {
                rotationY: x * 0.02,
                rotationX: -y * 0.02,
                duration: 0.6,
                ease: "power2.out",
                transformPerspective: 1000
            });
        });
    });
};

// 3. Entry Animation
const startIntro = () => {
    const tl = gsap.timeline();
    tl.from(".sidebar", { x: -100, opacity: 0, duration: 1.2, ease: "expo.out" })
      .from(".hero-section h1, .hero-section p", { y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out" }, "-=0.8")
      .from(".glass-card", { y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)" }, "-=0.6");
};

// Start Everything
window.onload = () => {
    initChart();
    initInteractions();
    startIntro();
};
// Mobile Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const toggleIcon = document.querySelector('.mobile-nav-toggle i');
    
    sidebar.classList.toggle('active');
    
    // Switch icon between Menu and Close
    if (sidebar.classList.contains('active')) {
        toggleIcon.classList.replace('ri-menu-2-line', 'ri-close-line');
    } else {
        toggleIcon.classList.replace('ri-close-line', 'ri-menu-2-line');
    }
}

// Close sidebar when a nav item is clicked (Mobile)
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            toggleSidebar();
        }
    });
});