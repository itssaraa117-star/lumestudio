// تهيئة الملف
document.addEventListener('DOMContentLoaded', function() {

    // تأثير الكتابة على النص
function typeWriter() {
    const text = "We Design Spaces That Tell Your Story";
    const element = document.getElementById('typing-text');
    let i = 0;
    let isDeleting = false;
    let typeSpeed = 100;
    
    function type() {
        const currentText = text.substring(0, i);
        element.innerHTML = currentText;
        
        if (!isDeleting && i < text.length) {
            i++;
            typeSpeed = 100; // سرعة الكتابة
        } else if (isDeleting && i > 0) {
            i--;
            typeSpeed = 50; // سرعة الحذف
        }
        
        // تغيير الاتجاه
        if (i === text.length) {
            isDeleting = true;
            typeSpeed = 1500; // انتظار قبل الحذف
        } else if (i === 0 && isDeleting) {
            isDeleting = false;
            typeSpeed = 500; // انتظار قبل البدء من جديد
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // بدء التأثير بعد تحميل الصفحة
    setTimeout(type, 1000);
}

// استدعاء الدالة
typeWriter();
    
    // تأثير شريط التنقل عند التمرير
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
    });
    
    // القائمة المتنقلة للجوّال
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
});

// عدّاد الأرقام المتحرك
function startCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // السرعة
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / speed;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current);
                setTimeout(updateCounter, 1);
            } else {
                counter.innerText = target;
            }
        };
        
        // بدء العد عند التمرير إلى العنصر
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// استدعاء الدالة عند التمرير
window.addEventListener('scroll', function() {
    const introSection = document.getElementById('intro');
    if (isElementInViewport(introSection)) {
        startCounters();
        window.removeEventListener('scroll', arguments.callee);
    }
});

// دالة للتحقق من ظهور العنصر في الشاشة
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
    );
}

// تأثير Parallax خفيف
function initParallax() {
    const heroSection = document.querySelector('.hero-section');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${rate * 0.3}px)`;
        }
    });
}

// تهيئة مكتبة AOS للتأثيرات عند التمرير
function initAOS() {
    // إذا كانت مكتبة AOS محملة
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
}

// استدعاء جميع الدوال عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // الدوال السابقة...
    initParallax();
    initAOS();
});
// تعيين صور افتراضية إذا لم تكن الصور موجودة
function setDefaultImages() {
    const images = document.querySelectorAll('img[src*="unsplash"]');
    
    images.forEach(img => {
        // يمكنك تغيير هذه الروابط لصور مناسبة
        const defaultImages = {
            'hero-bg': 'https://images.unsplash.com/photo-1615529328331-f8917597711f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
        };
        
        // تعيين صورة افتراضية
        if (!img.src || img.src.includes('unsplash')) {
            img.src = defaultImages['hero-bg'];
            img.onerror = function() {
                this.src = 'https://via.placeholder.com/1600x900/8B7355/FFFFFF?text=LUMÉ+Studio';
            };
        }
    });
}
// إضافة في نهاية ملف main.js

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading for images
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '0px 0px 100px 0px'
});

lazyImages.forEach(img => imageObserver.observe(img));

// Add loading animation for page transitions
document.addEventListener('DOMContentLoaded', function() {
    // Remove preloader if exists
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// Add back to top button
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: var(--shadow-md);
`;

document.body.appendChild(backToTopBtn);

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
        backToTopBtn.style.transform = 'translateY(0)';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
        backToTopBtn.style.transform = 'translateY(20px)';
    }
});