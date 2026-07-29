// ==================== 1. CANVAS SETUP & RESIZING ====================
const cursorCanvas = document.getElementById('cursor-canvas');
const ctxCursor = cursorCanvas.getContext('2d');

const bgCanvas = document.getElementById('bg-canvas');
const ctxBg = bgCanvas.getContext('2d');

let width, height;

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    cursorCanvas.width = width;
    cursorCanvas.height = height;
    bgCanvas.width = width;
    bgCanvas.height = height;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas(); 

// ==================== 2. UI EFFECTS ====================
function typeWriter(element, text, speed = 60, callback) {
    let i = 0;
    element.innerHTML = "";
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else if (callback) callback();
    }
    typing();
}

window.addEventListener('DOMContentLoaded', () => {
    const greetingEl = document.querySelector('.hero-greeting');
    const subtitleEl = document.querySelector('.hero-subtitle');
    if(greetingEl && subtitleEl) {
        setTimeout(() => {
            typeWriter(greetingEl, greetingEl.getAttribute('data-text'), 45, () => {
                setTimeout(() => {
                    typeWriter(subtitleEl, subtitleEl.getAttribute('data-text'), 30);
                }, 300);
            });
        }, 400);
    }
});

document.querySelectorAll('.glass-panel').forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        panel.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
});

document.querySelectorAll('.magnetic-btn').forEach(btn => {
    const wrap = btn.parentElement;
    wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px) scale(1.03)`; 
    });
    wrap.addEventListener('mouseleave', () => { 
        btn.style.transform = `translate(0px, 0px) scale(1)`; 
    });
});

document.querySelectorAll('.tilt-panel').forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
        const rect = panel.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10; 
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
        panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    panel.addEventListener('mouseleave', () => {
        panel.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if(entry.target.classList.contains('skill-category')) {
                entry.target.querySelectorAll('.skill-fill').forEach(fill => {
                    fill.style.transform = `scaleX(${parseInt(fill.getAttribute('data-width')) / 100})`;
                });
            }
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));


// ==================== 3. SPACE ARCADE ENGINE ====================
let frameCount = 0;
let stars = [], bugs = [], lasers = [], particles = [], ships = [];
let scrollY = window.scrollY;
let scrollVelocity = 0;

let mouse = { x: -1000, y: -1000 };
let trails = [];
let targetCursorColor = { r: 0, g: 240, b: 255 };
let currentCursorColor = { r: 0, g: 240, b: 255 };
let isHoveringUI = false;
let hoveringShip = null; 

// --- ASSET VECTORS ---
function drawUFO(ctx, type) {
    ctx.beginPath();
    switch(type) {
        case 0: 
            ctx.ellipse(0, 2, 12, 4, 0, 0, Math.PI * 2);
            ctx.moveTo(8, 0); ctx.arc(0, 0, 8, 0, Math.PI, true);
            ctx.moveTo(0, -8); ctx.lineTo(0, -12);
            ctx.moveTo(2, -14); ctx.arc(0, -14, 2, 0, Math.PI * 2);
            ctx.moveTo(-4, 6); ctx.lineTo(0, 12); ctx.lineTo(4, 6);
            break;
        case 1: 
            ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(8, -6); ctx.lineTo(-8, -6); ctx.closePath();
            ctx.moveTo(5, -6); ctx.arc(0, -6, 5, 0, Math.PI, true);
            ctx.moveTo(-2, -11); ctx.fillRect(-2, -14, 4, 3);
            ctx.moveTo(-8, 2); ctx.lineTo(-10, 10); ctx.lineTo(-4, 6);
            ctx.moveTo(0, 2); ctx.lineTo(0, 12); ctx.lineTo(4, 6);
            ctx.moveTo(8, 2); ctx.lineTo(10, 10); ctx.lineTo(4, 6);
            break;
        case 2: 
            ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(6, -6); ctx.lineTo(-6, -6); ctx.closePath();
            ctx.moveTo(-10, 0); ctx.lineTo(0, 6); ctx.lineTo(10, 0);
            ctx.moveTo(-4, 6); ctx.lineTo(0, 14); ctx.lineTo(4, 6);
            ctx.moveTo(4, -6); ctx.arc(0, -6, 4, 0, Math.PI, true);
            ctx.moveTo(2, -10); ctx.arc(0, -12, 2, 0, Math.PI * 2);
            break;
        case 3: 
            ctx.moveTo(0, -8); ctx.lineTo(14, 4); ctx.lineTo(-14, 4); ctx.closePath();
            ctx.moveTo(-6, 4); ctx.lineTo(-6, 8); ctx.lineTo(6, 8); ctx.lineTo(6, 4);
            ctx.moveTo(-2, 4); ctx.lineTo(-2, 12); ctx.lineTo(2, 12); ctx.lineTo(2, 4);
            ctx.moveTo(2, -4); ctx.arc(0, -4, 2, 0, Math.PI * 2);
            break;
        case 4: 
            ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(14, -2); ctx.lineTo(-14, -2); ctx.closePath();
            ctx.moveTo(-6, -2); ctx.lineTo(-4, -6); ctx.lineTo(4, -6); ctx.lineTo(6, -2);
            ctx.moveTo(-8, 2); ctx.lineTo(0, 10); ctx.lineTo(8, 2);
            ctx.moveTo(-2, -6); ctx.fillRect(-2, -10, 4, 4);
            ctx.moveTo(-3, -10); ctx.arc(0, -10, 3, 0, Math.PI, true);
            break;
        case 5: 
            ctx.ellipse(0, 0, 14, 3, 0, 0, Math.PI * 2);
            ctx.moveTo(8, -1); ctx.arc(0, -1, 8, 0, Math.PI, true);
            ctx.moveTo(0, -9); ctx.lineTo(0, 5);
            ctx.moveTo(-4, -7); ctx.lineTo(-8, -14);
            ctx.moveTo(4, -7); ctx.lineTo(8, -14);
            ctx.moveTo(-6, 3); ctx.lineTo(0, 10); ctx.lineTo(6, 3);
            break;
    }
    ctx.stroke();
}

function drawShip(ctx, type) {
    ctx.beginPath();
    switch(type) {
        case 0: 
            ctx.moveTo(0, -18); ctx.lineTo(4, -8); ctx.lineTo(10, -2); ctx.lineTo(14, 8); 
            ctx.lineTo(8, 6); ctx.lineTo(4, 12); ctx.lineTo(2, 16); ctx.lineTo(0, 10);
            ctx.lineTo(-2, 16); ctx.lineTo(-4, 12); ctx.lineTo(-8, 6); ctx.lineTo(-14, 8); 
            ctx.lineTo(-10, -2); ctx.lineTo(-4, -8); ctx.closePath();
            break;
        case 1: 
            ctx.moveTo(0, -16); ctx.lineTo(8, -4); ctx.lineTo(14, -4); ctx.lineTo(16, 2);
            ctx.lineTo(10, 8); ctx.lineTo(6, 12); ctx.lineTo(4, 18); ctx.lineTo(0, 14);
            ctx.lineTo(-4, 18); ctx.lineTo(-6, 12); ctx.lineTo(-10, 8); ctx.lineTo(-16, 2);
            ctx.lineTo(-14, -4); ctx.lineTo(-8, -4); ctx.closePath();
            break;
        case 2: 
            ctx.moveTo(-10, -16); ctx.lineTo(-6, -16); ctx.lineTo(-4, -4); ctx.lineTo(4, -4); 
            ctx.lineTo(6, -16); ctx.lineTo(10, -16); ctx.lineTo(14, 0); ctx.lineTo(16, 10); 
            ctx.lineTo(10, 12); ctx.lineTo(6, 16); ctx.lineTo(2, 14); ctx.lineTo(0, 12);
            ctx.lineTo(-2, 14); ctx.lineTo(-6, 16); ctx.lineTo(-10, 12); ctx.lineTo(-16, 10); 
            ctx.lineTo(-14, 0); ctx.closePath();
            break;
        case 3: 
            ctx.moveTo(0, -20); ctx.lineTo(6, -12); ctx.lineTo(6, -4); ctx.lineTo(14, -2);
            ctx.lineTo(16, 8); ctx.lineTo(12, 14); ctx.lineTo(8, 14); ctx.lineTo(6, 18);
            ctx.lineTo(0, 14); ctx.lineTo(-6, 18); ctx.lineTo(-8, 14); ctx.lineTo(-12, 14);
            ctx.lineTo(-16, 8); ctx.lineTo(-14, -2); ctx.lineTo(-6, -4); ctx.lineTo(-6, -12); ctx.closePath();
            break;
    }
    ctx.fill();
    ctx.stroke();
}

const bugStats = [
    { hp: 1,  score: 10,  color: '#eab308', speed: 1.5, scale: 0.7 }, 
    { hp: 2,  score: 20,  color: '#f97316', speed: 1.2, scale: 0.8 }, 
    { hp: 4,  score: 40,  color: '#ec4899', speed: 1.0, scale: 0.9 }, 
    { hp: 6,  score: 60,  color: '#d946ef', speed: 0.8, scale: 1.0 }, 
    { hp: 10, score: 100, color: '#ef4444', speed: 0.6, scale: 1.1 }, 
    { hp: 20, score: 250, color: '#991b1b', speed: 0.4, scale: 1.3 }  
];

// --- CLASSES ---
class Star {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.z = Math.random() * 2 + 0.1; 
        
        let r = Math.random();
        if(r < 0.3) this.color = 'rgba(0, 240, 255, '; 
        else if (r < 0.6) this.color = 'rgba(139, 92, 246, '; 
        else this.color = 'rgba(255, 255, 255, '; 
    }
    update() {
        this.y += (1 / this.z) * 1.2 + (scrollVelocity * 0.1);
        if (this.y > height) { this.y = 0; this.x = Math.random() * width; }
        if (this.y < 0) { this.y = height; }
    }
    draw() {
        ctxBg.fillStyle = `${this.color}${1 - this.z/2.5})`;
        ctxBg.fillRect(this.x, this.y, 2, 2);
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y;
        this.vx = (Math.random() - 0.5) * 5;
        this.vy = (Math.random() - 0.5) * 5;
        this.life = 1;
        this.color = color;
    }
    update() {
        this.x += this.vx; this.y += this.vy;
        this.life -= 0.02;
    }
    draw() {
        ctxBg.fillStyle = this.color;
        ctxBg.globalAlpha = this.life;
        ctxBg.fillRect(this.x, this.y, 3, 3);
        ctxBg.globalAlpha = 1;
    }
}

class Laser {
    constructor(x, y, isPlayer, color) {
        this.x = x; this.y = y;
        this.vy = -14; 
        this.isPlayer = isPlayer;
        this.color = color;
    }
    update() { this.y += this.vy; }
    draw() {
        ctxBg.fillStyle = this.color;
        ctxBg.shadowBlur = 8;
        ctxBg.shadowColor = this.color;
        ctxBg.fillRect(this.x - 1, this.y, 2, 12); 
        ctxBg.shadowBlur = 0;
    }
}

class Bug {
    constructor(type) {
        this.type = type;
        this.stats = bugStats[type];
        this.hp = this.stats.hp;
        this.x = Math.random() * width;
        this.y = -50; 
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = this.stats.speed;
        this.hitTimer = 0;
        this.bank = 0;
    }
    update() {
        this.y += this.vy + (scrollVelocity * 0.15);
        this.x += Math.sin(frameCount * 0.02 + this.y * 0.05) * 1.5 + this.vx;
        
        let targetBank = (Math.sin(frameCount * 0.02 + this.y * 0.05) * 1.5 + this.vx) * 0.1;

        let isPlayerActive = ships.some(s => s.isPlayer);
        if (!isPlayerActive) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let dist = Math.hypot(dx, dy);
            
            if (dist < 250) { 
                let force = (250 - dist) / 250;
                this.x -= (dx / dist) * force * 6; 
                this.y -= (dy / dist) * force * 3; 
                targetBank = -(dx / dist) * force * 0.8; 
            }
        }

        this.bank += (targetBank - this.bank) * 0.1;

        if (this.x < -50) this.x = width + 50;
        if (this.x > width + 50) this.x = -50;

        if (this.hitTimer > 0) this.hitTimer--;
        if (this.y > height + 50) this.hp = 0; 
    }
    draw() {
        ctxBg.save();
        ctxBg.translate(this.x, this.y);
        ctxBg.rotate(this.bank);
        ctxBg.scale(this.stats.scale, this.stats.scale);
        
        ctxBg.strokeStyle = this.hitTimer > 0 ? '#ffffff' : this.stats.color;
        ctxBg.lineWidth = 1.5;
        ctxBg.shadowBlur = this.hitTimer > 0 ? 15 : 5;
        ctxBg.shadowColor = ctxBg.strokeStyle;
        
        drawUFO(ctxBg, this.type);
        
        ctxBg.restore();
    }
}

class Ship {
    constructor(id, type) {
        this.id = id;
        this.type = type; 
        this.x = width / 5 * (id + 1);
        this.y = height - 120;
        this.isPlayer = false;
        
        this.kills = 0;
        this.score = 0;
        this.cooldown = 0;
        this.targetX = this.x;
        this.bank = 0;
        
        const specs = [
            { color: '#10b981', fireRate: 15, guns: 1, name: 'BYTE-SCOUT' },
            { color: '#00f0ff', fireRate: 12, guns: 2, name: 'SCRIPT-FIGHTER' },
            { color: '#8b5cf6', fireRate: 20, guns: 3, name: 'DATA-CRUISER' },
            { color: '#e2e8f0', fireRate: 35, guns: 5, name: 'KERNEL-DREAD' }
        ];
        this.spec = specs[type];
    }
    
    update() {
        this.cooldown--;
        let targetBank = 0;
        
        if (this.isPlayer) {
            let dx = mouse.x - this.x;
            this.x += dx * 0.12;
            this.y += (mouse.y - this.y) * 0.12;
            targetBank = dx * 0.005; 
            if (this.cooldown <= 0) this.fire(true);
        } else {
            let targetBug = bugs[0]; 
            bugs.forEach(b => { if(b.y > (targetBug?.y || 0)) targetBug = b; });
            
            if (targetBug) this.targetX = targetBug.x;
            
            let dx = this.targetX - this.x;
            this.x += dx * 0.02;
            
            let targetY = (height - 100) + Math.sin(frameCount * 0.02 + this.id * 10) * 20;
            this.y += (targetY - this.y) * 0.05;
            targetBank = dx * 0.003;

            ships.forEach(other => {
                if(other !== this && !other.isPlayer) {
                    let dist = this.x - other.x;
                    if(Math.abs(dist) < 70) this.x += dist > 0 ? 1.5 : -1.5;
                }
            });

            if (this.cooldown <= 0 && targetBug && Math.abs(this.x - targetBug.x) < 40) {
                this.fire(false);
            }
        }
        
        targetBank = Math.max(-0.4, Math.min(0.4, targetBank)); 
        this.bank += (targetBank - this.bank) * 0.1;
    }
    
    fire(isPlayer) {
        this.cooldown = this.spec.fireRate;
        let c = isPlayer ? '#00f0ff' : this.spec.color;
        
        if (this.spec.guns === 1) lasers.push(new Laser(this.x, this.y - 20, isPlayer, c));
        if (this.spec.guns === 2) {
            lasers.push(new Laser(this.x - 8, this.y - 5, isPlayer, c));
            lasers.push(new Laser(this.x + 8, this.y - 5, isPlayer, c));
        }
        if (this.spec.guns === 3) {
            lasers.push(new Laser(this.x, this.y - 20, isPlayer, c));
            lasers.push(new Laser(this.x - 12, this.y - 2, isPlayer, c));
            lasers.push(new Laser(this.x + 12, this.y - 2, isPlayer, c));
        }
        if (this.spec.guns === 5) {
            lasers.push(new Laser(this.x, this.y - 25, isPlayer, c));
            lasers.push(new Laser(this.x - 10, this.y - 10, isPlayer, c));
            lasers.push(new Laser(this.x + 10, this.y - 10, isPlayer, c));
            lasers.push(new Laser(this.x - 18, this.y + 5, isPlayer, c));
            lasers.push(new Laser(this.x + 18, this.y + 5, isPlayer, c));
        }
    }

    draw() {
        ctxBg.save();
        ctxBg.translate(this.x, this.y);
        ctxBg.rotate(this.bank);
        ctxBg.scale(0.9, 0.9); 
        
        ctxBg.fillStyle = this.isPlayer ? 'rgba(0, 240, 255, 0.15)' : 'rgba(0, 0, 0, 0.4)';
        ctxBg.strokeStyle = this.isPlayer ? '#00f0ff' : this.spec.color;
        ctxBg.lineWidth = 1.2;
        ctxBg.shadowBlur = this.isPlayer ? 15 : 5;
        ctxBg.shadowColor = ctxBg.strokeStyle;
        
        drawShip(ctxBg, this.type);
        ctxBg.restore();

        if (this.isPlayer) {
            ctxBg.fillStyle = '#00f0ff';
            ctxBg.font = '500 11px "Space Grotesk"';
            ctxBg.textAlign = 'center';
            ctxBg.fillText(`[ ${this.spec.name} - LINKED ]`, this.x, this.y + 40);
            ctxBg.fillStyle = '#ffffff';
            ctxBg.fillText(`KILLS: ${this.kills}  |  SCORE: ${this.score}`, this.x, this.y + 55);
        }
    }
}

for(let i=0; i<150; i++) stars.push(new Star());
ships.push(new Ship(0, 0));
ships.push(new Ship(1, 1));
ships.push(new Ship(2, 2));
ships.push(new Ship(3, 3));

// ==================== 4. INPUT LOGIC ====================
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    hoveringShip = null;
    if (!ships.find(s => s.isPlayer)) { 
        ships.forEach(s => {
            if (Math.hypot(s.x - mouse.x, s.y - mouse.y) < 50) hoveringShip = s;
        });
    }
});

document.querySelectorAll('a, button, input, textarea, .glass-panel').forEach(el => {
    el.addEventListener('mouseenter', function() {
        isHoveringUI = true;
        const colorData = this.getAttribute('data-color');
        if(colorData) targetCursorColor = { r: Number(colorData.split(',')[0]), g: Number(colorData.split(',')[1]), b: Number(colorData.split(',')[2]) };
    });
    el.addEventListener('mouseleave', () => {
        isHoveringUI = false;
        targetCursorColor = { r: 0, g: 240, b: 255 };
    });
});

window.addEventListener('mousedown', (e) => {
    const hud = document.getElementById('hud-overlay');
    
    if (e.target.closest('a, button, input, textarea, nav, .glass-panel, #hud-overlay')) {
        ships.forEach(s => s.isPlayer = false);
        if(hud) hud.classList.remove('game-active');
        return;
    }

    let clickedShip = null;
    let minDist = 70;
    ships.forEach(s => {
        let dist = Math.hypot(s.x - mouse.x, s.y - mouse.y);
        if (dist < minDist) { minDist = dist; clickedShip = s; }
    });

    if (clickedShip) {
        ships.forEach(s => s.isPlayer = false); 
        clickedShip.isPlayer = true;
        if(hud) hud.classList.add('game-active');
    } else {
        ships.forEach(s => s.isPlayer = false);
        if(hud) hud.classList.remove('game-active');
    }
});

window.addEventListener('scroll', () => {
    let currentScrollY = window.scrollY;
    scrollVelocity = currentScrollY - scrollY;
    scrollY = currentScrollY;
    setTimeout(() => { scrollVelocity = 0; }, 50);
});

// ==================== 5. GAME & CURSOR LOOP ====================
function lerp(start, end, amt) { return (1 - amt) * start + amt * end; }

function animateGame() {
    ctxBg.clearRect(0, 0, width, height);
    frameCount++;

    stars.forEach(s => { s.update(); s.draw(); });

    if (Math.random() < 0.025 && bugs.length < 12) {
        let r = Math.random();
        let type = 0;
        if(r > 0.4) type = 1;
        if(r > 0.7) type = 2;
        if(r > 0.85) type = 3;
        if(r > 0.95) type = 4;
        if(r > 0.98) type = 5;
        bugs.push(new Bug(type));
    }

    ships.forEach(s => { s.update(); s.draw(); });
    bugs.forEach(b => { b.update(); b.draw(); });
    particles.forEach((p, i) => { p.update(); p.draw(); if(p.life <= 0) particles.splice(i, 1); });

    for (let i = lasers.length - 1; i >= 0; i--) {
        let l = lasers[i];
        l.update();
        l.draw();

        let hit = false;
        for (let j = bugs.length - 1; j >= 0; j--) {
            let b = bugs[j];
            let hitRadius = b.stats.scale * 15; 
            
            if (Math.abs(l.x - b.x) < hitRadius && Math.abs(l.y - b.y) < hitRadius) {
                b.hp--;
                b.hitTimer = 4;
                hit = true;
                
                for(let k=0; k<2; k++) particles.push(new Particle(l.x, l.y, '#ffffff'));

                if (b.hp <= 0) {
                    for(let k=0; k<12; k++) particles.push(new Particle(b.x, b.y, b.stats.color));
                    
                    if(l.isPlayer) {
                        let pShip = ships.find(s => s.isPlayer);
                        if(pShip) { 
                            pShip.kills++; pShip.score += b.stats.score; 
                            
                            // Trigger HUD Kill Flash
                            const hud = document.getElementById('hud-overlay');
                            if(hud) {
                                hud.classList.add('kill-flash');
                                setTimeout(() => hud.classList.remove('kill-flash'), 150);
                            }
                        }
                    } else {
                        let closest = ships[0];
                        ships.forEach(s => { if(Math.abs(s.x - b.x) < Math.abs(closest.x - b.x)) closest = s; });
                        closest.kills++; closest.score += b.stats.score;
                    }
                    bugs.splice(j, 1);
                }
                break;
            }
        }
        if (hit || l.y < -20) lasers.splice(i, 1);
    }
    
    bugs = bugs.filter(b => b.hp > 0);


    // --- CURSOR LOGIC ---
    ctxCursor.clearRect(0, 0, width, height);

    currentCursorColor.r = lerp(currentCursorColor.r, targetCursorColor.r, 0.15);
    currentCursorColor.g = lerp(currentCursorColor.g, targetCursorColor.g, 0.15);
    currentCursorColor.b = lerp(currentCursorColor.b, targetCursorColor.b, 0.15);
    const rgbString = `${Math.round(currentCursorColor.r)}, ${Math.round(currentCursorColor.g)}, ${Math.round(currentCursorColor.b)}`;

    trails.push({ x: mouse.x, y: mouse.y });
    if (trails.length > 12) trails.shift();

    if (hoveringShip) {
        ctxCursor.strokeStyle = '#00f0ff';
        ctxCursor.lineWidth = 1.5;
        ctxCursor.beginPath();
        ctxCursor.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
        ctxCursor.moveTo(mouse.x - 24, mouse.y); ctxCursor.lineTo(mouse.x - 8, mouse.y);
        ctxCursor.moveTo(mouse.x + 24, mouse.y); ctxCursor.lineTo(mouse.x + 8, mouse.y);
        ctxCursor.moveTo(mouse.x, mouse.y - 24); ctxCursor.lineTo(mouse.x, mouse.y - 8);
        ctxCursor.moveTo(mouse.x, mouse.y + 24); ctxCursor.lineTo(mouse.x, mouse.y + 8);
        ctxCursor.stroke();
        
        ctxCursor.fillStyle = '#00f0ff';
        ctxCursor.font = '10px "Space Grotesk"';
        ctxCursor.fillText("PILOT", mouse.x + 22, mouse.y - 18);
    } else {
        for (let i = 0; i < trails.length; i++) {
            const p = trails[i];
            ctxCursor.beginPath();
            ctxCursor.moveTo(p.x, p.y); ctxCursor.lineTo(p.x + 8, p.y + 12);
            ctxCursor.lineTo(p.x + 2, p.y + 9); ctxCursor.lineTo(p.x - 4, p.y + 13);
            ctxCursor.closePath();
            ctxCursor.fillStyle = `rgba(${rgbString}, ${(i / trails.length) * 0.25})`;
            ctxCursor.fill();
        }

        ctxCursor.beginPath();
        ctxCursor.moveTo(mouse.x, mouse.y); ctxCursor.lineTo(mouse.x + 8, mouse.y + 12);
        ctxCursor.lineTo(mouse.x + 2, mouse.y + 9); ctxCursor.lineTo(mouse.x - 4, mouse.y + 13);
        ctxCursor.closePath();

        ctxCursor.fillStyle = isHoveringUI ? `rgba(${rgbString}, 0.9)` : `rgba(${rgbString}, 0.6)`;
        ctxCursor.shadowBlur = isHoveringUI ? 15 : 5;
        ctxCursor.shadowColor = `rgb(${rgbString})`;
        ctxCursor.fill();

        ctxCursor.strokeStyle = 'rgba(255,255,255,0.8)';
        ctxCursor.lineWidth = 1;
        ctxCursor.stroke();
        ctxCursor.shadowBlur = 0;
    }

    requestAnimationFrame(animateGame);
}
animateGame();