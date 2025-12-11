// ============================================
// PROFESSIONAL CRYPTO WEBSITE - JAVASCRIPT
// ============================================

// Particle System for Hero Background
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.particleCount = 100;
        
        this.init();
        this.animate();
        this.handleResize();
        this.handleMouseMove();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2,
                color: this.getRandomColor()
            });
        }
    }
    
    getRandomColor() {
        const colors = [
            'rgba(99, 102, 241, 0.6)',   // indigo
            'rgba(139, 92, 246, 0.6)',   // purple
            'rgba(236, 72, 153, 0.6)',   // pink
            'rgba(59, 130, 246, 0.6)',   // blue
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    updateParticles() {
        for (let particle of this.particles) {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                const force = (150 - distance) / 150;
                particle.x -= (dx / distance) * force * 2;
                particle.y -= (dy / distance) * force * 2;
            }
            
            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }
            
            // Keep particles in bounds
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
        }
    }
    
    drawParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 120)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
        
        // Draw particles
        for (let particle of this.particles) {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.fill();
            
            // Glow effect
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.radius * 3
            );
            gradient.addColorStop(0, particle.color);
            gradient.addColorStop(1, 'transparent');
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        }
    }
    
    animate() {
        this.updateParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
    
    handleResize() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
    }
    
    handleMouseMove() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }
}

// Mini Chart Generator
class MiniChart {
    constructor(canvas, symbol) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.symbol = symbol;
        this.data = this.generateData();
        this.init();
    }
    
    generateData() {
        const data = [];
        const points = 30;
        let value = Math.random() * 50 + 25;
        
        for (let i = 0; i < points; i++) {
            value += (Math.random() - 0.5) * 4;
            value = Math.max(20, Math.min(80, value));
            data.push(value);
        }
        return data;
    }
    
    init() {
        this.resize();
        this.draw();
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * window.devicePixelRatio;
        this.canvas.height = rect.height * window.devicePixelRatio;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    
    draw() {
        const width = this.canvas.width / window.devicePixelRatio;
        const height = this.canvas.height / window.devicePixelRatio;
        
        this.ctx.clearRect(0, 0, width, height);
        
        const min = Math.min(...this.data);
        const max = Math.max(...this.data);
        const range = max - min || 1;
        
        const isPositive = this.data[this.data.length - 1] > this.data[0];
        const gradient = this.ctx.createLinearGradient(0, 0, 0, height);
        
        if (isPositive) {
            gradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
            gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
        } else {
            gradient.addColorStop(0, 'rgba(239, 68, 68, 0.3)');
            gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
        }
        
        // Draw area
        this.ctx.beginPath();
        this.ctx.moveTo(0, height);
        
        for (let i = 0; i < this.data.length; i++) {
            const x = (i / (this.data.length - 1)) * width;
            const y = height - ((this.data[i] - min) / range) * height;
            this.ctx.lineTo(x, y);
        }
        
        this.ctx.lineTo(width, height);
        this.ctx.closePath();
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
        
        // Draw line
        this.ctx.beginPath();
        this.ctx.strokeStyle = isPositive ? '#22c55e' : '#ef4444';
        this.ctx.lineWidth = 2;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        for (let i = 0; i < this.data.length; i++) {
            const x = (i / (this.data.length - 1)) * width;
            const y = height - ((this.data[i] - min) / range) * height;
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        
        this.ctx.stroke();
    }
    
    update() {
        // Simulate price movement
        const lastValue = this.data[this.data.length - 1];
        const change = (Math.random() - 0.5) * 2;
        this.data.push(Math.max(20, Math.min(80, lastValue + change)));
        this.data.shift();
        this.draw();
    }
}

// Crypto Price Simulator
class CryptoPriceSimulator {
    constructor() {
        this.prices = {
            BTC: 43250,
            ETH: 2680,
            BNB: 315,
            SOL: 98,
            ADA: 0.52,
            XRP: 0.61
        };
        
        this.init();
    }
    
    init() {
        this.updatePrices();
        setInterval(() => this.updatePrices(), 3000);
    }
    
    updatePrices() {
        const tickerPrices = document.querySelectorAll('.ticker-price');
        const marketPrices = document.querySelectorAll('.market-price .price');
        
        tickerPrices.forEach(element => {
            const symbol = element.getAttribute('data-symbol');
            if (symbol && this.prices[symbol]) {
                const change = (Math.random() - 0.5) * 0.02;
                this.prices[symbol] *= (1 + change);
                
                const formattedPrice = this.formatPrice(this.prices[symbol]);
                element.textContent = formattedPrice;
                
                // Update change indicator
                const changeElement = element.parentElement.querySelector('.ticker-change');
                if (changeElement) {
                    const changePercent = (change * 100).toFixed(2);
                    changeElement.textContent = `${change >= 0 ? '+' : ''}${changePercent}%`;
                    changeElement.className = `ticker-change ${change >= 0 ? 'positive' : 'negative'}`;
                }
            }
        });
        
        marketPrices.forEach(element => {
            const card = element.closest('.market-card');
            if (card) {
                const symbol = card.querySelector('.market-icon').textContent.trim();
                let priceKey = '';
                
                if (symbol === '₿') priceKey = 'BTC';
                else if (symbol === 'Ξ') priceKey = 'ETH';
                else if (symbol === 'BNB') priceKey = 'BNB';
                else if (symbol === 'SOL') priceKey = 'SOL';
                
                if (priceKey && this.prices[priceKey]) {
                    const formattedPrice = this.formatPrice(this.prices[priceKey]);
                    element.textContent = formattedPrice;
                }
            }
        });
    }
    
    formatPrice(price) {
        if (price >= 1000) {
            return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        } else if (price >= 1) {
            return `$${price.toFixed(2)}`;
        } else {
            return `$${price.toFixed(4)}`;
        }
    }
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.nav-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            toggle.classList.toggle('active');
        });
    }
}

// Intersection Observer for Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.market-card, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Particle System
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
    
    // Initialize Mini Charts
    const chartCanvases = document.querySelectorAll('.mini-chart');
    const charts = [];
    chartCanvases.forEach(canvas => {
        const chart = new MiniChart(canvas, canvas.getAttribute('data-symbol'));
        charts.push(chart);
        
        // Update charts periodically
        setInterval(() => chart.update(), 2000);
    });
    
    // Initialize Crypto Price Simulator
    new CryptoPriceSimulator();
    
    // Initialize other features
    initSmoothScroll();
    initNavbarScroll();
    initMobileMenu();
    initScrollAnimations();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Handle window resize for charts
window.addEventListener('resize', () => {
    document.querySelectorAll('.mini-chart').forEach(canvas => {
        const chart = canvas.chartInstance;
        if (chart) {
            chart.resize();
            chart.draw();
        }
    });
});

