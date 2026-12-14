/**
 * =======================================================
 * CONFIGURATION - EASILY EDITABLE
 * =======================================================
 */
const birthdayConfig = {
    herName: "Pratima Basyal (Kanxiiii)",
    birthday: "Today",
    
    // Media files (Replace with actual paths)
    music: "music/birthday.mp3",
    backgroundVideo: "videos/background.MP4",
    finalBackgroundVideo: "videos/final-background.mp4",
    
    // Hero Section
    heroTitle: "Happy 18Th Birthday, Pratima Basyal (Kanxiiii) ❤️",
    heroSubtitle: "Today isn't just another day... it's the day someone incredibly special came into this world.",
    
    // Memory Universe
    memories: [
        { type: "photo", src: "images/pratima-01.JPEG", date: "Our First Date", title: "A magical evening", caption: "I still remember your smile that day." },
        { type: "photo", src: "images/pratima-02.JPEG", date: "Summer Trip", title: "Sunshine & You", caption: "The best times are always with you." },
        { type: "photo", src: "images/pratima-03.JPEG", date: "Winter Nights", title: "Cozy moments", caption: "Warm hugs and endless talks." },
        { type: "photo", src: "images/pratima-04.JPEG", date: "Just Because", title: "Everyday magic", caption: "You make ordinary days special." }
        // Add more photos or videos here, e.g. { type: "photo", src: "images/memory-05.jpg", date: "...", title: "...", caption: "..." }
    ],

    // The Letter
    letter: {
        greeting: "Dear Pratima Basyal (Kanxiiii),",
        content: "Happy 18Th Birthday to the most amazing person in my life. Words can hardly express how much you mean to me. Every moment with you feels like a beautiful dream that I never want to wake up from. Thank you for being you, for your kindness, your smile, and your beautiful heart. I love you more than words can say."
    },

    // Our Little Story (Book)
    story: [
        { title: "Chapter 1: The Beginning", content: "It started with a simple hello, but I had no idea that you would become my everything. Looking back, meeting you was the best thing that ever happened to me." },
        { title: "Chapter 2: The Memories", content: "From late-night calls to random adventures, every memory we've created is etched in my heart forever. We've laughed, we've cried, and we've grown together." },
        { title: "Chapter 3: The Little Things", content: "It's the way your eyes light up when you're happy. It's your voice that calms my mind. It's all the little things that make you so uniquely perfect." },
        { title: "Chapter 4: Today", content: "Today is all about you. We celebrate the day the world became a brighter place because you were born." },
        { title: "Chapter 5: Forever", content: "I can't wait to see what the future holds for us. There are so many more memories to make, so many more chapters to write. Here's to us." }
    ],

    // 100 Little Reasons (Showing a subset for performance/demo)
    reasons: [
        "Your beautiful smile.",
        "The way you laugh at my jokes.",
        "Your incredible kindness.",
        "How you make me feel safe.",
        "Your passion and drive.",
        "The way you look at me.",
        "Your gentle touch.",
        "How we can talk for hours.",
        "Your sense of humor.",
        "Because you are simply you."
        // Add up to 100 here
    ],

    // Time Capsule
    timeCapsuleMessage: "If you're reading this someday, I hope we're still smiling at the memories we made, holding hands, and looking forward to tomorrow.",

    // Final Surprise
    finalMessage: "I hope this little corner of the internet becomes one of your favorite memories. Made with ❤️ just for you."
};

/**
 * =======================================================
 * GLOBAL STATE & DOM ELEMENTS
 * =======================================================
 */
let currentSectionIndex = 0;
const sections = [
    'mystery', 'gift', 'hero', 'memories', 
    'letter', 'story', 'reasons', 'capsule', 'final'
];

// Audio & Video
const bgMusic = document.getElementById('backgroundMusic');
const bgVideo = document.getElementById('backgroundVideo');
const finalBgVideo = document.getElementById('finalBackgroundVideo');
const musicControl = document.getElementById('musicControl');
let isMusicPlaying = false;

// Sections
const sectionElements = sections.map(id => document.getElementById(id));

// Helper: Transition to next section
function goToSection(index) {
    if (index < 0 || index >= sections.length) return;
    
    // Hide current
    sectionElements[currentSectionIndex].classList.remove('active');
    setTimeout(() => {
        sectionElements[currentSectionIndex].classList.add('hidden');
        
        // Show next
        currentSectionIndex = index;
        sectionElements[currentSectionIndex].classList.remove('hidden');
        // small delay for display block to apply before opacity transition
        setTimeout(() => {
            sectionElements[currentSectionIndex].classList.add('active');
            handleSectionEnter(sections[currentSectionIndex]);
        }, 50);
    }, 1500); // Wait for fade out
}

function handleSectionEnter(sectionId) {
    if (sectionId === 'final') {
        triggerFinalSurprise();
    }
}

/**
 * =======================================================
 * 1. MYSTERY OPENING
 * =======================================================
 */
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const countdownEl = document.getElementById('countdown');

setTimeout(() => document.getElementById('mystery-text-1').classList.add('visible'), 1000);
setTimeout(() => {
    document.getElementById('mystery-text-2').classList.remove('hidden');
    setTimeout(() => document.getElementById('mystery-text-2').classList.add('visible'), 50);
}, 3000);
setTimeout(() => {
    document.querySelector('.mystery-buttons').classList.remove('hidden');
    setTimeout(() => document.querySelector('.mystery-buttons').classList.add('visible'), 50);
}, 5000);

btnNo.addEventListener('click', () => {
    btnNo.textContent = "Nice try 😌... but you have to see this.";
    setTimeout(() => startExperience(), 2000);
});

btnYes.addEventListener('click', startExperience);

function startExperience() {
    // Hide texts and buttons
    document.getElementById('mystery-text-1').classList.remove('visible');
    document.getElementById('mystery-text-2').classList.remove('visible');
    document.querySelector('.mystery-buttons').classList.remove('visible');
    
    // Start media
    bgMusic.play().catch(e => console.log("Audio play failed:", e));
    bgVideo.play().catch(e => console.log("Video play failed:", e));
    isMusicPlaying = true;
    musicControl.classList.remove('hidden');
    bgVideo.style.opacity = '1';

    setTimeout(() => {
        countdownEl.classList.remove('hidden');
        let count = 3;
        countdownEl.textContent = count;
        
        const countInterval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownEl.textContent = count;
            } else {
                clearInterval(countInterval);
                countdownEl.classList.add('hidden');
                // Flash effect can be added here
                goToSection(1); // Go to Gift
            }
        }, 1000);
    }, 1000);
}

// Music Controller
musicControl.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicControl.querySelector('.music-icon').textContent = '🔇';
    } else {
        bgMusic.play();
        musicControl.querySelector('.music-icon').textContent = '♪';
    }
    isMusicPlaying = !isMusicPlaying;
});

/**
 * =======================================================
 * 2. DIGITAL GIFT
 * =======================================================
 */
const btnOpenGift = document.getElementById('btn-open-gift');
const giftBoxContainer = document.getElementById('gift-box-container');
const giftBox = document.querySelector('.gift-box');

// Observers for fade text
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

document.querySelectorAll('.gift-text-1, .gift-text-2').forEach(el => observer.observe(el));

// When gift section enters (manual triggers since it's hidden initially)
setInterval(() => {
    if(currentSectionIndex === 1 && !giftBoxContainer.classList.contains('visible-gift')) {
        giftBoxContainer.classList.add('visible-gift');
        document.querySelector('.gift-text-1').classList.add('visible');
        
        setTimeout(() => {
            document.querySelector('.gift-text-2').classList.remove('hidden');
            setTimeout(() => document.querySelector('.gift-text-2').classList.add('visible'), 50);
        }, 2000);

        setTimeout(() => {
            giftBoxContainer.classList.remove('hidden');
            btnOpenGift.classList.remove('hidden');
        }, 4000);
    }
}, 500);

btnOpenGift.addEventListener('click', () => {
    giftBox.classList.add('opened');
    btnOpenGift.classList.add('hidden');
    
    // Add particle burst effect here via canvas
    createBurst(window.innerWidth/2, window.innerHeight/2);
    
    setTimeout(() => {
        goToSection(2); // Go to Hero
    }, 2500);
});

/**
 * =======================================================
 * 3. BIRTHDAY HERO
 * =======================================================
 */
document.getElementById('btn-enter-memories').addEventListener('click', () => {
    goToSection(3); // Go to Memories
    initMemoryUniverse();
});

/**
 * =======================================================
 * 4. MEMORY UNIVERSE
 * =======================================================
 */
function initMemoryUniverse() {
    const orbit = document.getElementById('memory-orbit');
    orbit.innerHTML = '';
    
    birthdayConfig.memories.forEach((mem, index) => {
        const item = document.createElement('div');
        item.className = 'memory-item';
        
        // Distribute in a circle/random spread
        const angle = (index / birthdayConfig.memories.length) * Math.PI * 2;
        
        if (mem.type === 'photo') {
            item.innerHTML = `<img src="${mem.src}" class="memory-thumb" alt="Memory" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiM1NSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSIjZmZmIiBkeT0iLjNlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGhvdG88L3RleHQ+PC9zdmc+'">`;
        }
        
        item.addEventListener('click', () => openMemoryModal(mem));
        orbit.appendChild(item);
    });

    positionMemoryItems();

    setTimeout(() => {
        document.getElementById('btn-next-letter').classList.remove('hidden');
    }, 3000);
}

function positionMemoryItems() {
    const items = document.querySelectorAll('#memory-orbit .memory-item');
    const isMobile = window.innerWidth <= 768;
    const radius = Math.min(window.innerWidth, window.innerHeight) * (isMobile ? 0.25 : 0.35);

    items.forEach((item, index) => {
        const angle = (index / items.length) * Math.PI * 2;
        const width = parseFloat(window.getComputedStyle(item).width) || 180;
        const height = parseFloat(window.getComputedStyle(item).height) || 240;
        const x = Math.cos(angle) * radius - width / 2;
        const y = Math.sin(angle) * radius - height / 2;

        item.style.left = `calc(50% + ${x}px)`;
        item.style.top = `calc(50% + ${y}px)`;
    });
}

window.addEventListener('resize', positionMemoryItems);

const memoryModal = document.getElementById('memory-modal');
const btnCloseMemory = document.getElementById('btn-close-memory');

function openMemoryModal(mem) {
    const mediaContainer = document.getElementById('memory-media-container');
    mediaContainer.innerHTML = '';
    
    if (mem.type === 'photo') {
        const img = document.createElement('img');
        img.src = mem.src;
        // Fallback placeholder if image not found
        img.onerror = () => img.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNTUiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZmlsbD0iI2ZmZiIgZHk9Ii4zZW0iIHRleHQtYW5jaG9yPSJtaWRkbGUiPlBob3RvPC90ZXh0Pjwvc3ZnPg==';
        mediaContainer.appendChild(img);
    } else if (mem.type === 'video') {
        const vid = document.createElement('video');
        vid.src = mem.src;
        vid.controls = true;
        vid.autoplay = true;
        mediaContainer.appendChild(vid);
    }
    
    document.getElementById('memory-title').textContent = mem.title;
    document.getElementById('memory-date').textContent = mem.date;
    document.getElementById('memory-caption').textContent = mem.caption;
    
    memoryModal.classList.remove('hidden');
    setTimeout(() => memoryModal.classList.add('visible'), 50);
}

btnCloseMemory.addEventListener('click', () => {
    memoryModal.classList.remove('visible');
    setTimeout(() => memoryModal.classList.add('hidden'), 500);
});

document.getElementById('btn-next-letter').addEventListener('click', () => {
    goToSection(4); // Go to Letter
});

/**
 * =======================================================
 * 5. THE LETTER
 * =======================================================
 */
const envelope = document.getElementById('envelope');
const envelopeContainer = document.getElementById('envelope-container');
const letterView = document.getElementById('letter-paper-view');
const greetingEl = document.getElementById('letter-greeting');
const bodyEl = document.getElementById('letter-body');

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
        envelopeContainer.classList.add('hidden');
        letterView.classList.remove('hidden');
        
        greetingEl.textContent = birthdayConfig.letter.greeting;
        typeText(bodyEl, birthdayConfig.letter.content, 50, () => {
            document.getElementById('btn-next-story').classList.remove('hidden');
        });

    }, 1500);
});

function typeText(element, text, speed, callback) {
    element.textContent = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

document.getElementById('btn-next-story').addEventListener('click', () => {
    goToSection(5); // Go to Story Book
    renderPage();
});


/**
 * =======================================================
 * 6. STORY BOOK
 * =======================================================
 */
let currentChapter = 0;
const titleEl = document.getElementById('chapter-title');
const contentEl = document.getElementById('chapter-content');
const numLeftEl = document.getElementById('page-num-left');

function renderPage() {
    const chapter = birthdayConfig.story[currentChapter];
    titleEl.textContent = chapter.title;
    contentEl.textContent = chapter.content;
    numLeftEl.textContent = `Page ${currentChapter + 1} of ${birthdayConfig.story.length}`;
    
    if (currentChapter === birthdayConfig.story.length - 1) {
        document.getElementById('btn-next-reasons').classList.remove('hidden');
    }
}

document.getElementById('btn-prev-page').addEventListener('click', () => {
    if (currentChapter > 0) {
        currentChapter--;
        renderPage();
    }
});

document.getElementById('btn-next-page').addEventListener('click', () => {
    if (currentChapter < birthdayConfig.story.length - 1) {
        currentChapter++;
        renderPage();
    }
});

document.getElementById('btn-next-reasons').addEventListener('click', () => {
    goToSection(6); // Go to Reasons
    renderReasons();
});


/**
 * =======================================================
 * 7. 100 LITTLE REASONS
 * =======================================================
 */
function renderReasons() {
    const wall = document.getElementById('reasons-wall');
    wall.innerHTML = '';
    
    birthdayConfig.reasons.forEach((reason, index) => {
        const card = document.createElement('div');
        card.className = 'reason-card';
        card.textContent = `#${index + 1}`;
        card.style.animationDelay = `${Math.random() * 2}s`;
        
        card.addEventListener('click', () => {
            document.getElementById('reason-text').textContent = reason;
            document.getElementById('reason-counter').textContent = `${index + 1} / ${birthdayConfig.reasons.length}`;
            
            const rModal = document.getElementById('reason-modal');
            rModal.classList.remove('hidden');
            setTimeout(() => {
                rModal.addEventListener('click', function closeRModal() {
                    rModal.classList.add('hidden');
                    rModal.removeEventListener('click', closeRModal);
                });
            }, 100);
        });
        
        wall.appendChild(card);
    });

    setTimeout(() => {
        document.getElementById('btn-next-capsule').classList.remove('hidden');
    }, 3000);
}

document.getElementById('btn-next-capsule').addEventListener('click', () => {
    goToSection(7); // Go to Capsule
});

/**
 * =======================================================
 * 8. TIME CAPSULE
 * =======================================================
 */
const capsule = document.getElementById('digital-capsule');
const msgContainer = document.getElementById('capsule-message-container');
const msgText = document.getElementById('capsule-message-text');

capsule.addEventListener('click', () => {
    capsule.style.transform = 'scale(1.5)';
    capsule.style.opacity = '0';
    
    setTimeout(() => {
        capsule.classList.add('hidden');
        msgContainer.classList.remove('hidden');
        msgText.textContent = birthdayConfig.timeCapsuleMessage;
    }, 1000);
});

document.getElementById('btn-next-final').addEventListener('click', () => {
    goToSection(8); // Go to Final
});

/**
 * =======================================================
 * 9. FINAL SURPRISE
 * =======================================================
 */
function triggerFinalSurprise() {
    // Crossfade background videos
    bgVideo.style.opacity = '0';
    finalBgVideo.play().catch(e => console.log(e));
    finalBgVideo.style.opacity = '0.5'; // Dimmed initially
    
    const sText1 = document.getElementById('final-text-1');
    const sText2 = document.getElementById('final-text-2');
    const sHeart = document.getElementById('final-heart');
    const sText3 = document.getElementById('final-text-3');
    const fCount = document.getElementById('final-countdown');

    // Phase 1
    setTimeout(() => { sText1.classList.remove('hidden'); setTimeout(()=> sText1.classList.add('visible'), 50) }, 1000);
    setTimeout(() => { sText1.classList.remove('visible'); }, 3000);
    setTimeout(() => { sText2.classList.remove('hidden'); setTimeout(()=> sText2.classList.add('visible'), 50) }, 4000);
    setTimeout(() => { sText2.classList.remove('visible'); }, 6000);

    // Phase 2
    setTimeout(() => {
        sHeart.classList.remove('hidden');
        sText3.classList.remove('hidden');
        setTimeout(()=> sText3.classList.add('visible'), 50);
    }, 7000);
    setTimeout(() => {
        sHeart.classList.add('hidden');
        sText3.classList.remove('visible');
    }, 10000);

    // Phase 3 Countdown
    setTimeout(() => {
        fCount.classList.remove('hidden');
        let c = 3;
        fCount.textContent = c;
        const cInt = setInterval(() => {
            c--;
            if(c > 0) {
                fCount.textContent = c;
                // Burst effect on each count
                createBurst(window.innerWidth/2, window.innerHeight/2);
            } else {
                clearInterval(cInt);
                fCount.classList.add('hidden');
                startCelebration();
            }
        }, 1000);
    }, 11000);
}

function startCelebration() {
    // Brighten final background
    finalBgVideo.style.opacity = '1';
    
    // Increase music slightly (simulate by making sure it's at 1)
    bgMusic.volume = 1;
    
    // Show celebration UI
    document.getElementById('final-suspense').classList.add('hidden');
    const cel = document.getElementById('final-celebration');
    cel.classList.remove('hidden');
    
    document.getElementById('final-message-1').classList.add('visible');
    document.getElementById('final-message-2').textContent = birthdayConfig.finalMessage;
    setTimeout(() => document.getElementById('final-message-2').classList.add('visible'), 1500);

    // Start fireworks canvas
    startFireworks();
}


/**
 * =======================================================
 * CANVAS PARTICLES & FIREWORKS
 * =======================================================
 */

// Basic background particles
const pCanvas = document.getElementById('particleCanvas');
const pCtx = pCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * pCanvas.width;
        this.y = Math.random() * pCanvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = Math.random() * -1 - 0.5; // moving up
        this.radius = Math.random() * 2;
        this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.y < 0) {
            this.y = pCanvas.height;
            this.x = Math.random() * pCanvas.width;
        }
    }
    draw() {
        pCtx.globalAlpha = this.alpha;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        pCtx.fillStyle = '#ffb3c6';
        pCtx.fill();
    }
}

for(let i=0; i<100; i++) particles.push(new Particle());

function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// Simple Burst for transitions
function createBurst(x, y) {
    // A more complex implementation could be added here
    // For now, a simple flash effect using CSS could also work, or just relying on Fireworks logic
}

// Fireworks for Finale
function startFireworks() {
    const fCanvas = document.getElementById('fireworksCanvas');
    const fCtx = fCanvas.getContext('2d');
    fCanvas.width = window.innerWidth;
    fCanvas.height = window.innerHeight;
    
    let fwParticles = [];
    
    function createExplosion(x, y) {
        for(let i=0; i<50; i++) {
            fwParticles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                alpha: 1,
                color: `hsl(${Math.random()*360}, 100%, 70%)`
            });
        }
    }
    
    function animateFW() {
        fCtx.fillStyle = 'rgba(0,0,0,0.1)';
        fCtx.fillRect(0,0, fCanvas.width, fCanvas.height);
        
        if (Math.random() < 0.05) {
            createExplosion(Math.random()*fCanvas.width, Math.random()*fCanvas.height/2);
        }
        
        for(let i = fwParticles.length-1; i>=0; i--) {
            let p = fwParticles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.alpha -= 0.02;
            
            fCtx.globalAlpha = p.alpha;
            fCtx.beginPath();
            fCtx.arc(p.x, p.y, 2, 0, Math.PI*2);
            fCtx.fillStyle = p.color;
            fCtx.fill();
            
            if(p.alpha <= 0) fwParticles.splice(i, 1);
        }
        requestAnimationFrame(animateFW);
    }
    animateFW();
}
