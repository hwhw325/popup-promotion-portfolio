document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 2. Parallax Effect for Hero Visual
    const heroVisual = document.querySelector('.hero-visual');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroVisual) {
            heroVisual.style.transform = `translateY(calc(-50% + ${scrolled * 0.1}px))`;
        }
    });

    // 3. Glitch Effect Randomizer
    const glitchTitle = document.querySelector('.glitch');
    if (glitchTitle) {
        setInterval(() => {
            const random = Math.random();
            if (random > 0.95) {
                glitchTitle.style.textShadow = `
                    ${Math.random() * 10 - 5}px 0 #FF006E,
                    ${Math.random() * 10 - 5}px 0 #3A86FF
                `;
                setTimeout(() => {
                    glitchTitle.style.textShadow = '2px 0 var(--primary), -2px 0 var(--secondary)';
                }, 50);
            }
        }, 100);
    }

    // 4. RSVP Form Submission
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = rsvpForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'PROCESSING...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'RESERVATION COMPLETE!';
                btn.style.background = 'var(--accent)';
                btn.style.color = 'black';
                
                // Alert for demo
                alert('예약이 성공적으로 접수되었습니다. 네온펄스에서 뵙겠습니다!');
                
                rsvpForm.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'var(--primary)';
                    btn.style.color = 'white';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Navbar dynamic background
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 5, 0.9)';
            nav.style.padding = '1rem 5%';
        } else {
            nav.style.background = 'transparent';
            nav.style.padding = '1.5rem 5%';
        }
    });

    // 6. Countdown Timer Logic (Target: 14 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 14);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(d).padStart(2, '0');
        document.getElementById('hours').innerText = String(h).padStart(2, '0');
        document.getElementById('mins').innerText = String(m).padStart(2, '0');
        document.getElementById('secs').innerText = String(s).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 7. FAQ Accordion Logic
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            faqItem.classList.toggle('active');

            // Close other items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) item.classList.remove('active');
            });
        });
    });

    // 8. Mouse Parallax for Floating Elements
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        document.querySelectorAll('.shape').forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const x = (window.innerWidth - mouseX * speed) / 100;
            const y = (window.innerHeight - mouseY * speed) / 100;

            shape.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    });
});
