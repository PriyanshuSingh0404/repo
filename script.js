// Interactive Scripts for Priyanshu's Portfolio

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });

        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // 3. Cursor Glow spotlight
    const cursorGlow = document.getElementById('cursorGlow');
    window.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }
    });

    // 4. Header Scroll styling
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 5. Name Typography Scramble & Reveal Animation
    const animatedName = document.getElementById('animatedName');
    if (animatedName) {
        const textStr = animatedName.textContent.trim();
        animatedName.innerHTML = ''; // Clear fallback
        
        // Split text into spans
        const chars = textStr.split('').map((char, index) => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char;
            span.style.transitionDelay = `${index * 80}ms`;
            animatedName.appendChild(span);
            return {
                element: span,
                originalText: char,
                scrambling: false
            };
        });

        // Reveal letters on load
        setTimeout(() => {
            chars.forEach(char => {
                char.element.classList.add('reveal');
            });
        }, 300);

        // Scramble animation
        const scrambleCharacters = '01XYZ#@$%&*!?[]{}<>';
        const scrambleWord = (targetChar) => {
            if (targetChar.scrambling) return;
            targetChar.scrambling = true;
            
            let count = 0;
            const maxIterations = 10;
            const interval = setInterval(() => {
                if (count >= maxIterations) {
                    clearInterval(interval);
                    targetChar.element.textContent = targetChar.originalText;
                    targetChar.scrambling = false;
                } else {
                    const randomIndex = Math.floor(Math.random() * scrambleCharacters.length);
                    targetChar.element.textContent = scrambleCharacters[randomIndex];
                    count++;
                }
            }, 60);
        };

        // Trigger scramble 1s after reveal finishes
        setTimeout(() => {
            chars.forEach((char, index) => {
                setTimeout(() => {
                    scrambleWord(char);
                }, index * 40);
            });
        }, 1100);

        // Hover scramble
        animatedName.addEventListener('mouseenter', () => {
            chars.forEach((char, index) => {
                setTimeout(() => {
                    scrambleWord(char);
                }, index * 30);
            });
        });

        // Letter-by-letter hover scramble
        chars.forEach(char => {
            char.element.addEventListener('mouseenter', () => {
                scrambleWord(char);
            });
        });
    }

    // 6. Section Reveal & Skill Bar observers
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    const skillCategoryElements = document.querySelectorAll('.skill-category');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                if (entry.target.classList.contains('skill-category')) {
                    const fills = entry.target.querySelectorAll('.skill-bar-fill');
                    fills.forEach(fill => {
                        const widthStr = fill.style.width;
                        fill.style.width = '0%';
                        setTimeout(() => {
                            fill.style.width = widthStr;
                        }, 100);
                    });
                }
                
                if (entry.target.classList.contains('about-stats')) {
                    animateStats();
                }
                
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollRevealElements.forEach(el => revealObserver.observe(el));
    skillCategoryElements.forEach(el => revealObserver.observe(el));
    
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        revealObserver.observe(aboutStats);
    }

    // Fade-in-up loads
    const fadeInUpElements = document.querySelectorAll('.fade-in-up');
    fadeInUpElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        el.style.transitionDelay = `${index * 120}ms`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 150);
    });

    // 7. Stats Number Counter
    let statsAnimated = false;
    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;
        
        const statNums = document.querySelectorAll('.stat-num');
        statNums.forEach(numElement => {
            const targetValStr = numElement.getAttribute('data-target');
            const hasPlus = targetValStr.includes('+');
            const hasD = targetValStr.toLowerCase().includes('rd');
            const targetValue = parseFloat(targetValStr);
            
            if (isNaN(targetValue)) return;
            
            let startVal = 0;
            const duration = 1500;
            const stepTime = 30;
            const totalSteps = duration / stepTime;
            const increment = targetValue / totalSteps;
            
            const timer = setInterval(() => {
                startVal += increment;
                if (startVal >= targetValue) {
                    clearInterval(timer);
                    numElement.textContent = targetValStr;
                } else {
                    const decimalParts = targetValStr.split('.');
                    const decimals = decimalParts.length > 1 ? decimalParts[1].replace(/[^0-9]/g, '').length : 0;
                    if (targetValue % 1 === 0) {
                        numElement.textContent = Math.floor(startVal) + (hasPlus ? '+' : '') + (hasD ? 'rd' : '');
                    } else {
                        numElement.textContent = startVal.toFixed(decimals) + (hasPlus ? '+' : '') + (hasD ? 'rd' : '');
                    }
                }
            }, stepTime);
        });
    }

    // 8. Active Nav Observer
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let isScrolling = false;
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                highlightNavigation();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });

    function highlightNavigation() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // 9. Floating Background Canvas Particle Nodes
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;
        
        let particles = [];
        const maxParticles = width < 768 ? 20 : 45;
        let mouse = { x: null, y: null, radius: 120 };
        
        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });
        
        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        window.addEventListener('resize', () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            initParticles();
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.alpha = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = this.x - mouse.x;
                    const dy = this.y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        const directionX = dx / distance;
                        const directionY = dy / distance;
                        
                        this.x += directionX * force * 1.5;
                        this.y += directionY * force * 1.5;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(244, 63, 94, ${this.alpha})`;
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < maxParticles; i++) {
                particles.push(new Particle());
            }
        }

        function drawConnections() {
            const maxDistance = 110;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const alpha = (1 - (distance / maxDistance)) * 0.12;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            drawConnections();
            requestAnimationFrame(animate);
        }

        initParticles();
        animate();
    }

    // 10. E-commerce Gamification: Spin the Wheel Game Logic
    const spinBtn = document.getElementById('spinBtn');
    const wheelCircle = document.getElementById('wheelCircle');
    const consoleText = document.getElementById('consoleText');
    const couponBox = document.getElementById('couponBox');
    const couponCode = document.getElementById('couponCode');
    const copyBtn = document.getElementById('copyBtn');

    // Rewards index mapping
    const REWARDS = [
        { name: "Free Shipping", type: "coupon", code: "SNAPSHIPFREE" },
        { name: "Try Again", type: "loss" },
        { name: "15% OFF Coupon", type: "coupon", code: "SNAPDEAL15" },
        { name: "50 Reward Coins", type: "coins" },
        { name: "Buy One Get One (BOGO) Deal", type: "coupon", code: "SNAPBOGO" },
        { name: "Try Again", type: "loss" },
        { name: "50% OFF Mega Coupon", type: "coupon", code: "SNAPMEGA50" },
        { name: "200 Reward Coins", type: "coins" }
    ];

    let isSpinning = false;
    let currentRotation = 0;

    if (spinBtn && wheelCircle && consoleText) {
        spinBtn.addEventListener('click', () => {
            if (isSpinning) return;
            isSpinning = true;

            // Reset UI states
            couponBox.style.display = 'none';
            consoleText.textContent = "Spinning... Analyzing user interaction metrics...";
            
            // 1. Pick a random winning index
            // We want it to be likely to win a coupon to show the full prototype state flow (e.g. index 0, 2, 4, 6)
            const winnableIndices = [0, 2, 3, 4, 6, 7];
            const randomIndex = winnableIndices[Math.floor(Math.random() * winnableIndices.length)];
            const prize = REWARDS[randomIndex];

            // 2. Calculate the exact rotation angle to stop on segment 'randomIndex'
            // The segment slice i is centered at (i * 45) + 22.5 degrees.
            // Alignment angle: R = (360 * rotations) - (i * 45) - 22.5.
            const fullRotations = 8 + Math.floor(Math.random() * 3); // 8-10 spins
            const targetRotation = (fullRotations * 360) - (randomIndex * 45) - 22.5;
            
            // Accumulate rotation so it spins forward continuously rather than resetting
            currentRotation += targetRotation;

            // Apply spin transition
            wheelCircle.style.transform = `rotate(${currentRotation}deg)`;

            // 3. Trigger rewards screen on transition complete (6s duration matches CSS)
            setTimeout(() => {
                isSpinning = false;
                
                // Display results based on win category
                if (prize.type === "coupon") {
                    consoleText.textContent = `🎉 Prototype success! You landed on "${prize.name}". Copy the reward coupon below to continue your buyer flow validation.`;
                    couponCode.textContent = prize.code;
                    couponBox.style.display = 'flex';
                    // Spawn celebratory confetti
                    spawnConfetti();
                } else if (prize.type === "coins") {
                    consoleText.textContent = `🪙 Landing confirmed: "${prize.name}". Reward coins have been credited to your mock customer loyalty profile.`;
                    spawnConfetti();
                } else {
                    consoleText.textContent = `🍂 Landed on "${prize.name}". Loss aversion trigger registered. Users are 40% more likely to spin again when near-miss cues are displayed.`;
                }
            }, 6100);
        });
    }

    // Copy to Clipboard logic
    if (copyBtn && couponCode) {
        copyBtn.addEventListener('click', () => {
            const codeText = couponCode.textContent;
            navigator.clipboard.writeText(codeText).then(() => {
                const icon = copyBtn.querySelector('i');
                // Change icon to checkmark temporarily
                if (icon) {
                    copyBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i data-lucide="copy" style="width: 16px; height: 16px;"></i>';
                        lucide.createIcons();
                    }, 2000);
                }
            });
        });
    }

    // Confetti generator function
    function spawnConfetti() {
        const playground = document.getElementById('playground');
        if (!playground) return;

        const colors = ['#f43f5e', '#00f2fe', '#a855f7', '#3b82f6', '#f59e0b'];
        const numPieces = 80;

        for (let i = 0; i < numPieces; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            
            // Random properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100; // %
            const size = Math.random() * 8 + 5; // px
            const delay = Math.random() * 1.5; // s
            const duration = Math.random() * 2 + 2; // s

            piece.style.cssText = `
                position: absolute;
                top: 0px;
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                background-color: ${color};
                opacity: 0.8;
                border-radius: 50%;
                pointer-events: none;
                z-index: 5;
                transform: translateY(-20px) rotate(0deg);
                animation: fallDown ${duration}s linear ${delay}s forwards;
            `;

            playground.appendChild(piece);

            // Clean up DOM after animation completes
            setTimeout(() => {
                piece.remove();
            }, (duration + delay) * 1000);
        }
    }

    // Inject CSS keyframes for falling confetti dynamically
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes fallDown {
            0% {
                transform: translateY(-20px) rotate(0deg);
                opacity: 0.8;
            }
            100% {
                transform: translateY(450px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // 11. Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm && formStatus && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            submitBtn.disabled = true;
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <svg class="animate-spin" style="width: 16px; height: 16px; border: 2px solid #ffffff; border-top-color: transparent; border-radius: 50%; display: inline-block;" viewBox="0 0 24 24"></svg>
            `;
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                formStatus.classList.add('success');
                formStatus.textContent = '🚀 Success! Your message was submitted. Priyanshu will get back to you immediately.';
                
                contactForm.reset();
                
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = 'form-status';
                }, 5000);
            }, 1800);
        });
    }
});
