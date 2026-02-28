// ====== CONFIGURATION ======
const totalImages = 68;
const imageFolder = 'img/';
const imagePrefix = 'photo_';
const imageSuffix = '_2026-02-26_19-33-39.jpg';

// ====== GALERIE - Génération des images ======
function generateGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    
    for (let i = 1; i <= totalImages; i++) {
        // Créer les noms de fichiers avec le bon format
        let imagePath;
        if (i === 1) {
            imagePath = `${imageFolder}${imagePrefix}${i}${imageSuffix}`;
        } else if (i <= 9) {
            imagePath = `${imageFolder}${imagePrefix}${i}${imageSuffix}`;
        } else {
            imagePath = `${imageFolder}${imagePrefix}${i}${imageSuffix}`;
        }

        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-image', imagePath);
        galleryItem.setAttribute('data-index', i);

        galleryItem.innerHTML = `
            <img src="${imagePath}" alt="Product ${i}" loading="lazy">
            <div class="gallery-item-overlay">
                <div class="gallery-item-title">Produit ${i}</div>
            </div>
        `;

        galleryItem.addEventListener('click', () => openLightbox(imagePath, i));
        galleryGrid.appendChild(galleryItem);
    }
}

// ====== LIGHTBOX ======
let currentImageIndex = 1;

function openLightbox(imagePath, index) {
    currentImageIndex = index;
    const modal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    
    lightboxImage.src = imagePath;
    updateLightboxCounter();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxCounter() {
    const counter = document.getElementById('lightbox-counter');
    counter.textContent = `${currentImageIndex} / ${totalImages}`;
}

function getImagePath(index) {
    return `${imageFolder}${imagePrefix}${index}${imageSuffix}`;
}

function showPreviousImage() {
    currentImageIndex = currentImageIndex > 1 ? currentImageIndex - 1 : totalImages;
    const lightboxImage = document.getElementById('lightbox-image');
    lightboxImage.src = getImagePath(currentImageIndex);
    updateLightboxCounter();
}

function showNextImage() {
    currentImageIndex = currentImageIndex < totalImages ? currentImageIndex + 1 : 1;
    const lightboxImage = document.getElementById('lightbox-image');
    lightboxImage.src = getImagePath(currentImageIndex);
    updateLightboxCounter();
}

// Event listeners Lightbox
document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('lightbox-modal')) {
        closeLightbox();
    }
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev').addEventListener('click', showPreviousImage);
document.querySelector('.lightbox-next').addEventListener('click', showNextImage);

// Navigation clavier pour la lightbox
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox-modal').classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPreviousImage();
    if (e.key === 'ArrowRight') showNextImage();
});

// ====== SCROLL REVEAL ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function initScrollReveal() {
    document.querySelectorAll('[data-scroll]').forEach(element => {
        observer.observe(element);
    });
}

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Fermer le menu mobile si ouvert
            closeMenuMobile();
        }
    });
});

// ====== MENU MOBILE ======
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

function toggleMenuMobile() {
    navMenu.classList.toggle('active');
}

function closeMenuMobile() {
    navMenu.classList.remove('active');
}

menuToggle.addEventListener('click', toggleMenuMobile);
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenuMobile);
});

// ====== PARALLAX EFFECT ======
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('.parallax');
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        element.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    });
});

// ====== ANIMATIONS CTA BUTTON ======
const ctaButton = document.querySelector('.cta-button');

ctaButton.addEventListener('mouseover', function() {
    this.style.transform = 'translateY(-3px)';
    this.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.4)';
});

ctaButton.addEventListener('mouseout', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
});

ctaButton.addEventListener('click', () => {
    const gallery = document.getElementById('gallery');
    gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ====== FORM SUBMISSION ======
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Animation de succès
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Message envoyé!';
    submitBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    // Réinitialiser le formulaire
    this.reset();
    
    // Restaurer le bouton après 2 secondes
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }, 2000);
});

// ====== ACTIVE NAV LINK ON SCROLL ======
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            const correspondingLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (correspondingLink) {
                correspondingLink.classList.add('active');
                correspondingLink.style.color = 'var(--accent-color)';
            }
        }
    });
});

// ====== PARALLAXE HERO ======
const heroSection = document.querySelector('.hero');
const heroImage = document.querySelector('.hero-image');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (heroImage) {
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// ====== ANIMATION STAGGER POUR LES ITEMS GALERIE ======
function animateGalleryItems() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.05}s`;
        item.style.animation = 'staggerIn 0.6s ease-out backwards';
    });
}

// ====== HOVER EFFECT AMÉLIORE POUR LES BOUTONS ======
function setupButtonEffects() {
    const buttons = document.querySelectorAll('.cta-button, .submit-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8), transparent)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'rippleEffect 0.6s ease-out';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Animation ripple CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ====== INITIALIZATION ======
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎨 Kenzo Shop - Initialisation du site');
    
    // Générer la galerie
    generateGallery();
    
    // Initialiser les animations de scroll reveal
    initScrollReveal();
    
    // Animer les items de la galerie
    setTimeout(animateGalleryItems, 100);
    
    // Setup des effets de boutons
    setupButtonEffects();
    
    console.log('✨ Site prêt!');
});

// ====== LAZY LOADING IMAGES ======
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====== THEME MODE TOGGLE (pour plus tard) ======
function initThemeToggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    if (prefersDark.matches) {
        document.body.classList.add('dark-theme');
    }
}

initThemeToggle();
