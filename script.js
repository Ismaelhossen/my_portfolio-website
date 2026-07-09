// ================================================================
// Navbar Scroll Effect
// ================================================================
window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ================================================================
// Mobile Menu Toggle
// ================================================================
const toggler = document.getElementById('navToggler');
const mobileMenu = document.getElementById('mobileMenu');

toggler.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
        toggler.classList.remove('active');
        mobileMenu.classList.remove('open');
    });
});

// ================================================================
// Active link highlight
// ================================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-btn)');
const mobileLinks = document.querySelectorAll('.mobile-menu a:not(.nav-btn)');

function updateActiveLink() {
    let current = '';
    const scrollPosition = window.scrollY + 150;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    if (!current && sections.length > 0) {
        current = sections[0].getAttribute('id');
    }
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
    mobileLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);
window.addEventListener('resize', updateActiveLink);

// ================================================================
// টাইপিং অ্যানিমেশন
// ================================================================
document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('typed-name');
    const descElement = document.getElementById('typed-desc');

    if (!nameElement || !descElement) return;

    const nameText = "IsMaIL Hossen";
    const descText = "Front-End Developer passionate about creating modern websites.";

    let nameIndex = 0;
    let descIndex = 0;

    function typeName() {
        if (nameIndex < nameText.length) {
            nameElement.textContent = nameText.substring(0, nameIndex + 1);
            nameIndex++;
            setTimeout(typeName, 80);
        } else {
            setTimeout(typeDescription, 500);
        }
    }

    function typeDescription() {
        if (descIndex < descText.length) {
            descElement.textContent = descText.substring(0, descIndex + 1);
            descIndex++;
            setTimeout(typeDescription, 50);
        }
    }

    setTimeout(typeName, 500);
});

// ================================================================
// স্ক্রল অ্যানিমেশন – Intersection Observer
// ================================================================
document.addEventListener('DOMContentLoaded', function() {
    // 1. ফেইড-ইন এলিমেন্ট (About, Projects)
    const fadeElements = document.querySelectorAll('.fade-up, .fade-up-left, .fade-up-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 2. Skills – প্রোগ্রেস বার অ্যানিমেশন
    const progressBars = document.querySelectorAll('.progress-fill');

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width') || '0';
                bar.style.setProperty('--target-width', targetWidth + '%');
                bar.classList.add('animated');
                progressObserver.unobserve(bar);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -30px 0px'
    });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // 3. Contact সেকশনের কার্ড অ্যানিমেশন
    const contactCards = document.querySelectorAll('.contact-cards-row .info-card, .contact-cards-row .form-card');

    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                contactObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    });

    contactCards.forEach(card => {
        contactObserver.observe(card);
    });
});

// ================================================================
// Contact Form – Web3Forms
// ================================================================
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = this;
    const formData = new FormData(form);
    const messageDiv = document.getElementById('formMessage');

    const btn = form.querySelector('.send-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            messageDiv.className = 'form-message';
            if (data.success) {
                messageDiv.classList.add('success');
                messageDiv.textContent = '✅ Your message has been sent successfully!';
                form.reset();
            } else {
                messageDiv.classList.add('error');
                messageDiv.textContent = '❌ ' + (data.message || 'Something went wrong. Please try again.');
            }
            btn.innerHTML = originalText;
            btn.disabled = false;
        })
        .catch(error => {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Network error. Please check your internet connection and try again.';
            btn.innerHTML = originalText;
            btn.disabled = false;
        });
});