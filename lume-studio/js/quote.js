// Quote Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('quoteForm');
    const submitBtn = document.getElementById('submitBtn');
    const loader = document.getElementById('loader');
    const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');
    const charCount = document.getElementById('charCount');
    const messageInput = document.getElementById('message');
    const fileInput = document.getElementById('attachment');
    const fileList = document.getElementById('fileList');
    let files = [];

    // Character counter for message
    messageInput.addEventListener('input', function() {
        const length = this.value.length;
        charCount.textContent = length;
        
        if (length > 1000) {
            this.value = this.value.substring(0, 1000);
            charCount.textContent = 1000;
        }
        
        // Change color based on length
        if (length > 900) {
            charCount.style.color = '#ff6b6b';
        } else if (length > 700) {
            charCount.style.color = '#ffa726';
        } else {
            charCount.style.color = 'var(--text-light)';
        }
    });

    // File upload handling
    fileInput.addEventListener('change', function(e) {
        const newFiles = Array.from(e.target.files);
        
        // Check file sizes (max 5MB each)
        const oversizedFiles = newFiles.filter(file => file.size > 5 * 1024 * 1024);
        
        if (oversizedFiles.length > 0) {
            alert('بعض الملفات تتجاوز الحجم المسموح به (5MB لكل ملف)');
            return;
        }
        
        // Add new files to array
        files = [...files, ...newFiles];
        updateFileList();
        
        // Reset input to allow adding more files
        fileInput.value = '';
    });

    // Update file list display
    function updateFileList() {
        fileList.innerHTML = '';
        
        files.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            const fileIcon = getFileIcon(file.type);
            const fileSize = formatFileSize(file.size);
            
            fileItem.innerHTML = `
                ${fileIcon}
                <span>${file.name}</span>
                <span>(${fileSize})</span>
                <button class="remove-file" data-index="${index}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            fileList.appendChild(fileItem);
        });
        
        // Add remove file functionality
        document.querySelectorAll('.remove-file').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                files.splice(index, 1);
                updateFileList();
            });
        });
    }

    // Get appropriate icon for file type
    function getFileIcon(fileType) {
        if (fileType.startsWith('image/')) {
            return '<i class="fas fa-file-image"></i>';
        } else if (fileType.includes('pdf')) {
            return '<i class="fas fa-file-pdf"></i>';
        } else if (fileType.includes('word') || fileType.includes('document')) {
            return '<i class="fas fa-file-word"></i>';
        } else {
            return '<i class="fas fa-file"></i>';
        }
    }

    // Format file size
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Form validation
    function validateForm(formData) {
        const errors = [];
        
        // Name validation
        if (!formData.get('name') || formData.get('name').trim().length < 2) {
            errors.push('الرجاء إدخال اسم صحيح');
        }
        
        // Phone validation (Saudi format)
        const phoneRegex = /^(05|5)(5|0|3|6|4|9|1|8|7)([0-9]{7})$/;
        if (!phoneRegex.test(formData.get('phone'))) {
            errors.push('الرجاء إدخال رقم هاتف سعودي صحيح');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.get('email'))) {
            errors.push('الرجاء إدخال بريد إلكتروني صحيح');
        }
        
        return errors;
    }

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable submit button and show loader
        submitBtn.disabled = true;
        loader.classList.add('active');
        
        // Get form data
        const formData = new FormData(form);
        
        // Add files to form data
        files.forEach(file => {
            formData.append('attachments[]', file);
        });
        
        // Validate form
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            alert('الرجاء تصحيح الأخطاء التالية:\n' + errors.join('\n'));
            submitBtn.disabled = false;
            loader.classList.remove('active');
            return;
        }
        
        // Simulate API call (replace with actual API endpoint)
        try {
            // For demo purposes, we'll simulate a delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            showSuccessModal();
            
            // Reset form
            form.reset();
            files = [];
            updateFileList();
            charCount.textContent = '0';
            
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('حدث خطأ أثناء إرسال النموذج. الرجاء المحاولة مرة أخرى.');
        } finally {
            // Re-enable submit button and hide loader
            submitBtn.disabled = false;
            loader.classList.remove('active');
        }
    });

    // Success modal functions
    function showSuccessModal() {
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Send confirmation email (simulated)
        sendConfirmationEmail(formData);
    }

    function hideSuccessModal() {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Modal event listeners
    closeModal.addEventListener('click', hideSuccessModal);
    
    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === this) {
            hideSuccessModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successModal.classList.contains('active')) {
            hideSuccessModal();
        }
    });

    // Send confirmation email (simulated)
    function sendConfirmationEmail(formData) {
        const emailData = {
            to: formData.get('email'),
            subject: 'تم استلام طلب عرض السعر - LUMÉ Studio',
            body: `
                عزيزي/عزيزتي ${formData.get('name')},
                
                شكراً لك على تقديم طلب عرض السعر.
                
                تفاصيل طلبك:
                - نوع المشروع: ${formData.get('projectType')}
                - الميزانية: ${formData.get('budget')}
                - الجدول الزمني: ${formData.get('timeline')}
                
                سنقوم بالاتصال بك خلال 24 ساعة عمل.
                
                مع تحياتنا،
                فريق LUMÉ Studio
            `
        };
        
        console.log('Confirmation email sent:', emailData);
        // In a real application, you would send this to your backend
    }

    // Input focus animations
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Add shake animation for invalid inputs
    function shakeElement(element) {
        element.classList.add('shake');
        setTimeout(() => {
            element.classList.remove('shake');
        }, 500);
    }

    // Drag and drop for file upload
    const uploadLabel = document.querySelector('.upload-label');
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadLabel.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadLabel.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadLabel.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        uploadLabel.style.borderColor = 'var(--primary-color)';
        uploadLabel.style.backgroundColor = '#f0f0f0';
    }

    function unhighlight() {
        uploadLabel.style.borderColor = '#e0e0e0';
        uploadLabel.style.backgroundColor = '#fafafa';
    }

    uploadLabel.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const droppedFiles = dt.files;
        
        // Update file input
        fileInput.files = droppedFiles;
        
        // Trigger change event
        const event = new Event('change', { bubbles: true });
        fileInput.dispatchEvent(event);
    }
});