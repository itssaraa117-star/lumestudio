// بيانات المشاريع الوهمية
const projects = [
    {
        id: 1,
        title: "فيلا فاخرة في الرياض",
        description: "تصميم داخلي كامل لفيلا مساحة 800 م²، دمج بين الطابع العصري واللمسات التقليدية",
        image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "residential",
        tags: ["فيلا", "تصميم كامل", "أثاث مخصص"]
    },
    {
        id: 2,
        title: "مكتب محاماة عصري",
        description: "تصميم مكتبي يجمع بين الاحترافية والراحة، مع تخصيص مساحات العمل والتعاون",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "offices",
        tags: ["مكتب", "احترافي", "مساحات مرنة"]
    },
    {
        id: 3,
        title: "كافيه راقي في جدة",
        description: "تصميم فريد لكافيه يجمع بين الطابع الصناعي واللمسات الدافئة",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
        category: "cafes",
        tags: ["كافيه", "صناعي", "جو دافئ"]
    },
    {
        id: 4,
        title: "شقة دوبلكس عصرية",
        description: "تحديث كامل لشقة دوبلكس مع الحفاظ على الهيكل الأصلي وإضافة لمسات عصرية",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "residential",
        tags: ["شقة", "تحديث", "تصميم عصري"]
    },
    {
        id: 5,
        title: "معرض أثاث فاخر",
        description: "تصميم معرض يعرض الأثاث بطريقة فنية مع تركيز على الإضاءة والتجربة",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "commercial",
        tags: ["معرض", "أثاث", "إضاءة فنية"]
    },
    {
        id: 6,
        title: "مطعم عائلي",
        description: "تصميم مطعم يوفر مساحات عائلية مريحة مع جو دافئ ومريح",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "commercial",
        tags: ["مطعم", "عائلي", "جو دافئ"]
    },
    {
        id: 7,
        title: "شقة استوديو ذكية",
        description: "تصميم شقة استوديو صغيرة مع حلول تخزين ذكية وتقنيات منزلية متطورة",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "residential",
        tags: ["استوديو", "ذكي", "تخزين مبدع"]
    },
    {
        id: 8,
        title: "صالون تجميل فاخر",
        description: "تصميم صالون تجميل يعكس الفخامة مع التركيز على خصوصية العملاء",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "commercial",
        tags: ["صالون", "فاخر", "خصوصية"]
    }
];

// عرض المشاريع في الشبكة
function renderProjects(filter = 'all') {
    const projectsGrid = document.getElementById('projects-grid');
    
    // تصفية المشاريع
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(project => project.category === filter);
    
    // إنشاء HTML للمشاريع
    let projectsHTML = '';
    
    filteredProjects.forEach(project => {
        projectsHTML += `
            <div class="project-card" data-category="${project.category}" data-id="${project.id}">
                <img src="${project.image}" alt="${project.title}" class="project-image">
                <div class="project-overlay">
                    <span class="project-category">${getCategoryName(project.category)}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                </div>
            </div>
        `;
    });
    
    projectsGrid.innerHTML = projectsHTML;
    
    // إضافة حدث النقر على كل بطاقة
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            const projectId = parseInt(this.getAttribute('data-id'));
            openLightbox(projectId);
        });
    });
}

// الحصول على اسم التصنيف بالعربية
function getCategoryName(category) {
    const categories = {
        'residential': 'سكني',
        'commercial': 'تجاري',
        'offices': 'مكاتب',
        'cafes': 'كافيهات'
    };
    return categories[category] || category;
}

// فلترة المشاريع
function initFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة النشط من جميع الأزرار
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // إضافة النشط للزر المحدد
            this.classList.add('active');
            
            // الحصول على قيمة الفلتر
            const filterValue = this.getAttribute('data-filter');
            
            // إضافة تأثير التلاشي قبل تغيير المحتوى
            const grid = document.getElementById('projects-grid');
            grid.style.opacity = '0';
            grid.style.transform = 'translateY(20px)';
            
            // عرض المشاريع المفلترة بعد تأثير
            setTimeout(() => {
                renderProjects(filterValue);
                grid.style.opacity = '1';
                grid.style.transform = 'translateY(0)';
                grid.style.transition = 'all 0.5s ease';
            }, 300);
        });
    });
}

// Lightbox
function openLightbox(projectId) {
    const project = projects.find(p => p.id === projectId);
    const lightbox = document.getElementById('lightbox');
    
    if (!project || !lightbox) return;
    
    // تعيين محتوى الـ Lightbox
    document.getElementById('lightbox-image').src = project.image;
    document.getElementById('lightbox-image').alt = project.title;
    document.getElementById('lightbox-title').textContent = project.title;
    document.getElementById('lightbox-description').textContent = project.description;
    
    // إضافة التاغات
    const tagsContainer = document.getElementById('lightbox-tags');
    tagsContainer.innerHTML = '';
    
    project.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'lightbox-tag';
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
    });
    
    // إظهار الـ Lightbox
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // إغلاق الـ Lightbox عند النقر على الزر
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    
    // إغلاق الـ Lightbox عند النقر خارج المحتوى
    lightbox.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });
    
    // إغلاق الـ Lightbox بمفتاح Esc
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    renderProjects();
    initFilter();
    
    // إضافة تأثيرات للمشاريع عند التمرير
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});