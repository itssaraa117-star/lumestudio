// Gallery Slider
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.gallery-img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');
    let currentIndex = 0;

    // عرض الصورة بناءً على الفهرس
    function showImage(index) {
        // إخفاء جميع الصور
        images.forEach(img => img.classList.remove('active'));
        
        // إزالة النشط من جميع الثمبنيل
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // عرض الصورة المحددة
        images[index].classList.add('active');
        thumbnails[index].classList.add('active');
        currentIndex = index;
    }

    // الانتقال للصورة التالية
    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    // الانتقال للصورة السابقة
    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    // أحداث الأزرار
    if (nextBtn) {
        nextBtn.addEventListener('click', nextImage);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevImage);
    }

    // أحداث الثمبنيل
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            showImage(index);
        });
    });

    // التمرير السريع بالمفاتيح
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            if (e.key === 'ArrowRight') {
                nextImage();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            }
        }
    });

    // Auto Slide (اختياري)
    let slideInterval = setInterval(nextImage, 5000);

    // إيقاف Auto Slide عند التفاعل
    const gallery = document.querySelector('.gallery-main');
    if (gallery) {
        gallery.addEventListener('mouseenter', function() {
            clearInterval(slideInterval);
        });
        
        gallery.addEventListener('mouseleave', function() {
            slideInterval = setInterval(nextImage, 5000);
        });
    }

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // مراقبة العناصر لإضافة تأثيرات
    document.querySelectorAll('.service-item').forEach(item => {
        observer.observe(item);
    });

    // Before/After Hover Effect
    const beforeImg = document.querySelector('.before img');
    const afterImg = document.querySelector('.after img');

    if (beforeImg && afterImg) {
        beforeImg.addEventListener('mouseenter', function() {
            this.style.filter = 'grayscale(0)';
        });
        
        beforeImg.addEventListener('mouseleave', function() {
            this.style.filter = 'grayscale(0.7)';
        });
    }
});