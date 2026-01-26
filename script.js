
        // --- Particle Animation ---
        const canvas = document.getElementById('canvas-container');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray;
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() * 1.5) - 0.75;
                this.speedY = (Math.random() * 1.5) - 0.75;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.size > 0.2) this.size -= 0.01; 
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                }
            }
            draw() {
                ctx.fillStyle = 'rgba(212, 175, 55, 0.5)'; // Gold particles
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < 100; i++) particlesArray.push(new Particle());
        }
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
                if (particlesArray[i].size <= 0.3) { // Re-spawn tiny particles
                    particlesArray.splice(i, 1);
                    i--;
                    particlesArray.push(new Particle());
                }
            }
            requestAnimationFrame(animateParticles);
        }
        initParticles();
        animateParticles();

        // --- Scroll Animations (Intersection Observer) ---
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Fill Skill Bars
                    if (entry.target.classList.contains('skill-bar-fill')) {
                        entry.target.style.width = entry.target.getAttribute('data-width');
                    }
                    // Show Timeline items
                    if (entry.target.classList.contains('container')) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.skill-bar-fill').forEach(el => observer.observe(el));
        document.querySelectorAll('.container').forEach(el => observer.observe(el));

        // --- Sticky Footer Logic ---
        window.addEventListener('scroll', () => {
            const footer = document.getElementById('contact-footer');
            if (window.scrollY > 500) {
                footer.classList.add('active');
            } else {
                footer.classList.remove('active');
            }
        });