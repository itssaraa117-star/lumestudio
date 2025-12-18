// Admin Panel JavaScript

// Login Page
if (document.querySelector('.login-page')) {
    const loginForm = document.getElementById('loginForm');
    const showPasswordBtn = document.getElementById('showPassword');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('loginBtn');
    const loader = loginBtn.querySelector('.loader');
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');

    // Toggle password visibility
    showPasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });

    // Show notification
    function showNotification(message, type = 'success') {
        notificationText.textContent = message;
        notification.className = 'notification';
        notification.classList.add('show', type);
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // Login form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Validation
        if (!username || !password) {
            showNotification('الرجاء ملء جميع الحقول', 'error');
            return;
        }
        
        // Show loader
        loginBtn.disabled = true;
        loader.classList.add('active');
        
        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Demo credentials
            if (username === 'admin' && password === 'admin123') {
                showNotification('تم تسجيل الدخول بنجاح!');
                
                // Redirect to dashboard after delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
            }
        } catch (error) {
            showNotification(error.message, 'error');
        } finally {
            // Hide loader
            loginBtn.disabled = false;
            loader.classList.remove('active');
        }
    });
}

// Dashboard
if (document.querySelector('.dashboard')) {
    // Menu toggle for mobile
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                // Simulate logout
                localStorage.removeItem('admin_token');
                window.location.href = 'login.html';
            }
        });
    }
    
    // Table actions
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
                const row = this.closest('tr');
                row.style.opacity = '0';
                row.style.transform = 'translateX(100px)';
                
                setTimeout(() => {
                    row.remove();
                    // Show success message
                    showDashboardNotification('تم حذف المشروع بنجاح');
                }, 300);
            }
        });
    });
    
    // Show notification on dashboard
    function showDashboardNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'dashboard-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Add dashboard notification styles
    const style = document.createElement('style');
    style.textContent = `
        .dashboard-notification {
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            transform: translateY(100%);
            transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 4000;
            max-width: 400px;
        }
        
        .dashboard-notification.show {
            transform: translateY(0);
        }
        
        .dashboard-notification .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .dashboard-notification i {
            font-size: 20px;
        }
    `;
    document.head.appendChild(style);
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const rows = document.querySelectorAll('.projects-table tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // Initialize AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 50
        });
    }
}

// File upload functionality
function initFileUpload() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            const previewContainer = this.nextElementSibling;
            
            if (previewContainer && previewContainer.classList.contains('file-preview')) {
                previewContainer.innerHTML = '';
                
                files.forEach((file, index) => {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        const preview = document.createElement('div');
                        preview.className = 'file-preview-item';
                        
                        if (file.type.startsWith('image/')) {
                            preview.innerHTML = `
                                <img src="${e.target.result}" alt="${file.name}">
                                <button type="button" class="remove-file" data-index="${index}">
                                    <i class="fas fa-times"></i>
                                </button>
                            `;
                        } else {
                            preview.innerHTML = `
                                <div class="file-icon">
                                    <i class="fas fa-file"></i>
                                </div>
                                <span class="file-name">${file.name}</span>
                                <button type="button" class="remove-file" data-index="${index}">
                                    <i class="fas fa-times"></i>
                                </button>
                            `;
                        }
                        
                        previewContainer.appendChild(preview);
                    };
                    
                    reader.readAsDataURL(file);
                });
            }
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initFileUpload();
    
    // Auto-hide notifications after 5 seconds
    setTimeout(() => {
        document.querySelectorAll('.notification.show').forEach(notification => {
            notification.classList.remove('show');
        });
    }, 5000);
});