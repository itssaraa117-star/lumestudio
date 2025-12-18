// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // إغلاق جميع العناصر الأخرى
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // فتح/إغلاق العنصر الحالي
            item.classList.toggle('active');
        });
    });
    
    // Auto-open first FAQ item
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
    
    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Process steps animation
    const processSteps = document.querySelectorAll('.process-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepNumber = entry.target.querySelector('.step-number');
                stepNumber.style.animation = 'pulse 2s infinite';
                
                setTimeout(() => {
                    stepNumber.style.animation = 'none';
                }, 2000);
            }
        });
    }, { threshold: 0.5 });
    
    processSteps.forEach(step => {
        observer.observe(step);
    });
});