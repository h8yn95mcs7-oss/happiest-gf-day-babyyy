// ===== CONFIGURATION =====
const CONFIG = {
    introText: "Every moment with you is a memory I treasure. Every word from you is music to my ears. You are my everything.",
    
    memories: [
        {
            image: "assets/photo1.jpg",
            date: "January 15, 2023",
            caption: "First coffee date. I knew this was special."
        },
        {
            image: "assets/photo2.jpg",
            date: "March 22, 2023",
            caption: "Our first trip together. Pure happiness."
        },
        {
            image: "assets/photo3.jpg",
            date: "June 10, 2023",
            caption: "Every sunset is better with you."
        }
    ],
    
    promises: [
        "I'll make you laugh every single day",
        "I'll hold your hand through everything",
        "I'll never stop fighting for us",
        "I'll be your safe place",
        "I'll love you more each day",
        "I'll always be by your side"
    ],
    
    letter: `My Dearest,

I don't have the words to truly express how much you mean to me. You've changed my world in ways I never imagined possible.

Every moment with you feels like coming home. Every laugh, every tear, every silent moment - they all mean everything to me.

I promise to spend the rest of my life making you as happy as you make me. You're not just my love; you're my best friend, my inspiration, my everything.

Forever yours,
Me ❤️`,
    
    finalMessage: "I love you more than words could ever say. Thank you for being my happiest day, every single day. 💕"
};

let lenis;

// ===== LOADING SCREEN =====
function startLoadingSequence() {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');
    
    new Typed('#loadingText', {
        strings: ["For someone who means everything."],
        typeSpeed: 50,
        showCursor: false,
        onComplete: () => {
            setTimeout(() => {
                gsap.to(loadingScreen, {
                    opacity: 0,
                    duration: 1,
                    onComplete: () => {
                        loadingScreen.style.display = 'none';
                        mainContent.style.display = 'block';
                        gsap.from(mainContent, { opacity: 0, duration: 0.5 });
                        setTimeout(() => {
                            initAll();
                        }, 100);
                    }
                });
            }, 1500);
        }
    });
}

// ===== INIT ALL =====
function initAll() {
    initSmoothScroll();
    setupLanding();
    setupIntro();
    setupTimeline();
    setupMusicPlayer();
    setupPromises();
    setupLetter();
    setupSurprise();
    setupParticles();
}

// ===== SMOOTH SCROLL (LENIS) =====
function initSmoothScroll() {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
}

// ===== LANDING PAGE =====
function setupLanding() {
    const openBtn = document.getElementById('openBtn');
    
    openBtn.addEventListener('click', () => {
        const intro = document.getElementById('intro');
        if (lenis) {
            lenis.scrollTo(intro, {
                duration: 1.5,
                offset: 0,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        }
    });
}

// ===== INTRO SECTION =====
function setupIntro() {
    const continueBtn = document.getElementById('continueBtn');
    
    new Typed('#introText', {
        strings: [CONFIG.introText],
        typeSpeed: 40,
        showCursor: false,
        onComplete: () => {
            gsap.to(continueBtn, {
                opacity: 0.7,
                duration: 0.5
            });
        }
    });

    continueBtn.addEventListener('click', () => {
        const timeline = document.getElementById('timeline');
        if (lenis) {
            lenis.scrollTo(timeline, {
                duration: 1.5,
                offset: 0,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        }
    });
}

// ===== TIMELINE =====
function setupTimeline() {
    const container = document.getElementById('timelineContainer');
    
    CONFIG.memories.forEach((memory, index) => {
        const card = document.createElement('div');
        card.className = 'timeline-card';
        card.innerHTML = `
            <img src="${memory.image}" alt="Memory">
            <div class="timeline-card-date">${memory.date}</div>
            <div class="timeline-card-caption">${memory.caption}</div>
        `;
        container.appendChild(card);
        
        gsap.to(card, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: index * 0.2,
            scrollTrigger: {
                trigger: card,
                start: 'top center+=100',
                toggleActions: 'play none none none'
            }
        });
    });
}

// ===== MUSIC PLAYER =====
function setupMusicPlayer() {
    const playBtn = document.getElementById('playBtn');
    const progressBar = document.querySelector('.progress-bar');
    const progress = document.getElementById('progress');
    const timeDisplay = document.getElementById('timeDisplay');
    
    // Create audio element
    const audio = new Audio('assets/music.mp3');
    let isPlaying = false;
    
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPlaying) {
            audio.pause();
            playBtn.classList.remove('playing');
        } else {
            audio.play().catch(err => console.log('Audio play error:', err));
            playBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
    
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progress.style.width = percent + '%';
            
            const current = formatTime(audio.currentTime);
            const duration = formatTime(audio.duration);
            timeDisplay.textContent = `${current} / ${duration}`;
        }
    });
    
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audio.currentTime = percent * audio.duration;
    });
    
    function formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// ===== PROMISES =====
function setupPromises() {
    const container = document.getElementById('promisesContainer');
    
    CONFIG.promises.forEach((promise, index) => {
        const card = document.createElement('div');
        card.className = 'promise-card';
        card.innerHTML = `
            <div class="promise-card-inner">
                <div class="promise-card-front">
                    <p>${index + 1}</p>
                </div>
                <div class="promise-card-back">
                    <p>${promise}</p>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
        
        container.appendChild(card);
    });
}

// ===== LETTER =====
function setupLetter() {
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    const letterText = document.getElementById('letterText');
    
    letterText.innerHTML = CONFIG.letter.replace(/\n/g, '<br>');
    
    envelope.addEventListener('click', () => {
        envelope.classList.add('opened');
        setTimeout(() => {
            letterContent.style.display = 'block';
        }, 600);
    });
}

// ===== SURPRISE =====
function setupSurprise() {
    const surpriseText = document.getElementById('surpriseText');
    const surpriseContent = document.getElementById('surpriseContent');
    const finalMessage = document.getElementById('finalMessage');
    
    finalMessage.innerHTML = CONFIG.finalMessage;
    
    surpriseText.addEventListener('click', () => {
        startConfetti();
        gsap.to(surpriseText, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                surpriseText.style.display = 'none';
                surpriseContent.style.display = 'block';
            }
        });
    });
}

// ===== PARTICLES =====
function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.radius = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===== CONFETTI =====
function startConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class ConfettiParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.w = Math.random() * 8 + 4;
            this.h = Math.random() * 8 + 4;
            this.opacity = 1;
            this.vx = (Math.random() - 0.5) * 8;
            this.vy = Math.random() * 8 + 4;
            this.rotation = Math.random() * Math.PI * 2;
        }
        
        update() {
            this.y += this.vy;
            this.x += this.vx;
            this.opacity -= 0.01;
            this.rotation += 0.1;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillStyle = `hsl(${Math.random() * 60 + 200}, 100%, 50%)`;
            ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new ConfettiParticle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].opacity <= 0) {
                particles.splice(i, 1);
            }
        }
        
        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    startLoadingSequence();
});

window.addEventListener('resize', () => {
    if (lenis) {
        lenis.resize();
    }
});