// Add Project Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addProjectForm');
    const publishBtn = document.getElementById('publishBtn');
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    const loader = publishBtn.querySelector('.loader');
    const successModal = document.getElementById('successModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const closeModal = document.getElementById('closeModal');
    const imagePreview = document.getElementById('imagePreview');
    const featuredImageSelect = document.getElementById('featuredImage');
    const projectImagesInput = document.getElementById('projectImages');
    const descCharCount = document.getElementById('descCharCount');
    const projectDescription = document.getElementById('projectDescription');
    
    let uploadedImages = [];

    // Character counter for description
    projectDescription.addEventListener('input', function() {
        const length = this.value.length;
        descCharCount.textContent = length;
        
        if (length > 2000) {
            this.value = this.value.substring(0, 2000);
            descCharCount.textContent = 2000;
        }
        
        // Update preview
        updatePreview();
    });

    // Image upload handling
    projectImagesInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        
        // Clear previous previews
        uploadedImages = [];
        imagePreview.innerHTML = '';
        featuredImageSelect.innerHTML = '<option value="" disabled selected>اختر صورة رئيسية</option>';
        featuredImageSelect.disabled = false;
        
        // Process each file
        files.forEach((file, index) => {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('الرجاء رفع صور فقط');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert(`الصورة "${file.name}" تتجاوز الحجم المسموح به (5MB)`);
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Add to uploaded images array
                uploadedImages.push({
                    id: index,
                    name: file.name,
                    url: e.target.result,
                    size: file.size
                });
                
                // Create preview element
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';
                previewItem.setAttribute('data-index', index);
                
                previewItem.innerHTML = `
                    <div class="preview-image">
                        <img src="${e.target.result}" alt="${file.name}">
                        <div class="preview-overlay">
                            <button type="button" class="remove-image" data-index="${index}">
                                <i class="fas fa-times"></i>
                            </button>
                            <button type="button" class="set-featured" data-index="${index}">
                                <i class="fas fa-star"></i>
                                تعيين كرئيسية
                            </button>
                        </div>
                    </div>
                    <div class="preview-info">
                        <span class="file-name">${file.name}</span>
                        <span class="file-size">${formatFileSize(file.size)}</span>
                    </div>
                `;
                
                imagePreview.appendChild(previewItem);
                
                // Add to featured image select
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `صورة ${index + 1}: ${file.name}`;
                featuredImageSelect.appendChild(option);
                
                // Add event listeners for preview item
                const removeBtn = previewItem.querySelector('.remove-image');
                const setFeaturedBtn = previewItem.querySelector('.set-featured');
                
                removeBtn.addEventListener('click', function() {
                    removeImage(index);
                });
                
                setFeaturedBtn.addEventListener('click', function() {
                    setFeaturedImage(index);
                });
            };
            
            reader.readAsDataURL(file);
        });
        
        // Reset input to allow adding more images
        this.value = '';
    });

    // Remove image function
    function removeImage(index) {
        // Remove from array
        uploadedImages = uploadedImages.filter(img => img.id !== index);
        
        // Remove from DOM
        const previewItem = document.querySelector(`.preview-item[data-index="${index}"]`);
        if (previewItem) {
            previewItem.style.transform = 'scale(0)';
            previewItem.style.opacity = '0';
            
            setTimeout(() => {
                previewItem.remove();
            }, 300);
        }
        
        // Update featured image select
        updateFeaturedImageSelect();
    }

    // Set featured image function
    function setFeaturedImage(index) {
        featuredImageSelect.value = index;
        
        // Update UI
        document.querySelectorAll('.preview-item').forEach(item => {
            item.classList.remove('featured');
        });
        
        const featuredItem = document.querySelector(`.preview-item[data-index="${index}"]`);
        if (featuredItem) {
            featuredItem.classList.add('featured');
        }
    }

    // Update featured image select
    function updateFeaturedImageSelect() {
        featuredImageSelect.innerHTML = '<option value="" disabled selected>اختر صورة رئيسية</option>';
        
        uploadedImages.forEach((img, index) => {
            const option = document.createElement('option');
            option.value = img.id;
            option.textContent = `صورة ${index + 1}: ${img.name}`;
            featuredImageSelect.appendChild(option);
        });
        
        if (uploadedImages.length === 0) {
            featuredImageSelect.disabled = true;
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

    // Update preview function
    function updatePreview() {
        const title = document.getElementById('projectTitle').value || 'عنوان المشروع';
        const description = projectDescription.value || 'وصف المشروع سيظهر هنا...';
        const tags = document.getElementById('projectTags').value || '';
        
        document.getElementById('previewTitle').textContent = title;
        document.getElementById('previewDescription').textContent = 
            description.length > 150 ? description.substring(0, 150) + '...' : description;
        
        // Update tags preview
        const tagsContainer = document.getElementById('previewTags');
        tagsContainer.innerHTML = '';
        
        if (tags) {
            tags.split(',').forEach(tag => {
                const trimmedTag = tag.trim();
                if (trimmedTag) {
                    const tagElement = document.createElement('span');
                    tagElement.className = 'preview-tag';
                    tagElement.textContent = trimmedTag;
                    tagsContainer.appendChild(tagElement);
                }
            });
        }
    }

    // Form validation
    function validateForm(formData) {
        const errors = [];
        
        // Title validation
        if (!formData.get('title') || formData.get('title').trim().length < 5) {
            errors.push('عنوان المشروع يجب أن يكون على الأقل 5 أحرف');
        }
        
        // Category validation
        if (!formData.get('category')) {
            errors.push('الرجاء اختيار تصنيف للمشروع');
        }
        
        // Description validation
        if (!formData.get('description') || formData.get('description').trim().length < 50) {
            errors.push('وصف المشروع يجب أن يكون على الأقل 50 حرفاً');
        }
        
        // Images validation
        if (uploadedImages.length === 0) {
            errors.push('الرجاء رفع صورة واحدة على الأقل للمشروع');
        }
        
        // Featured image validation
        if (!formData.get('featuredImage') && uploadedImages.length > 0) {
            errors.push('الرجاء اختيار صورة رئيسية للمشروع');
        }
        
        return errors;
    }

    // Show success modal
    function showSuccessModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Hide success modal
    function hideSuccessModal() {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Save as draft
    saveDraftBtn.addEventListener('click', async function() {
        const formData = new FormData(form);
        
        // Add images data
        uploadedImages.forEach(img => {
            formData.append('images[]', JSON.stringify(img));
        });
        
        // Validate form
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            alert('الرجاء تصحيح الأخطاء التالية:\n' + errors.join('\n'));
            return;
        }
        
        // Show loading
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
        
        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showSuccessModal(
                'تم الحفظ بنجاح!',
                'تم حفظ المشروع كمسودة بنجاح. يمكنك مراجعته وتعديله لاحقاً.'
            );
        } catch (error) {
            alert('حدث خطأ أثناء حفظ المسودة: ' + error.message);
        } finally {
            // Reset button
            this.disabled = false;
            this.innerHTML = '<i class="fas fa-save"></i> حفظ كمسودة';
        }
    });

    // Publish project
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        
        // Add images data
        uploadedImages.forEach(img => {
            formData.append('images[]', JSON.stringify(img));
        });
        
        // Validate form
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            alert('الرجاء تصحيح الأخطاء التالية:\n' + errors.join('\n'));
            return;
        }
        
        // Show loading
        publishBtn.disabled = true;
        loader.classList.add('active');
        
        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            showSuccessModal(
                'تم النشر بنجاح!',
                'تم نشر المشروع بنجاح على الموقع. يمكنك معاينته الآن.'
            );
            
            // Reset form
            form.reset();
            uploadedImages = [];
            imagePreview.innerHTML = '';
            featuredImageSelect.innerHTML = '<option value="" disabled selected>اختر صورة رئيسية بعد رفع الصور</option>';
            featuredImageSelect.disabled = true;
            updatePreview();
            
        } catch (error) {
            alert('حدث خطأ أثناء نشر المشروع: ' + error.message);
        } finally {
            // Reset button
            publishBtn.disabled = false;
            loader.classList.remove('active');
        }
    });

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

    // Initialize preview updates
    document.getElementById('projectTitle').addEventListener('input', updatePreview);
    document.getElementById('projectTags').addEventListener('input', updatePreview);
    
    // Add CSS for image preview
    const style = document.createElement('style');
    style.textContent = `
        .file-upload-area {
            border: 3px dashed #e0e0e0;
            border-radius: 15px;
            padding: 40px 20px;
            text-align: center;
            background-color: #fafafa;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .file-upload-area:hover {
            border-color: var(--primary-color);
            background-color: #f5f5f5;
        }
        
        .file-upload-area input[type="file"] {
            position: absolute;
            top: 0;
            right: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
            z-index: 2;
        }
        
        .upload-placeholder {
            pointer-events: none;
            z-index: 1;
        }
        
        .upload-placeholder i {
            font-size: 60px;
            color: var(--primary-color);
            margin-bottom: 20px;
        }
        
        .upload-placeholder p {
            color: var(--text-color);
            font-size: 1.1rem;
            margin-bottom: 10px;
        }
        
        .file-types {
            color: var(--text-light);
            font-size: 0.9rem;
        }
        
        .image-preview {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }
        
        .preview-item {
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            overflow: hidden;
            transition: all 0.3s ease;
        }
        
        .preview-item:hover {
            border-color: var(--primary-color);
            transform: translateY(-5px);
        }
        
        .preview-item.featured {
            border-color: var(--accent-color);
            box-shadow: 0 5px 20px rgba(212, 175, 55, 0.2);
        }
        
        .preview-image {
            position: relative;
            height: 120px;
            overflow: hidden;
        }
        
        .preview-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .preview-overlay {
            position: absolute;
            top: 0;
            right: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent);
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            justify-content: space-between;
            padding: 10px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .preview-item:hover .preview-overlay {
            opacity: 1;
        }
        
        .remove-image,
        .set-featured {
            background: rgba(255, 255, 255, 0.9);
            border: none;
            border-radius: 20px;
            padding: 6px 12px;
            font-size: 0.8rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 5px;
            transition: all 0.3s ease;
        }
        
        .remove-image:hover {
            background: #ff4757;
            color: white;
        }
        
        .set-featured:hover {
            background: var(--accent-color);
            color: white;
        }
        
        .preview-info {
            padding: 10px;
            background: white;
        }
        
        .file-name {
            display: block;
            font-size: 0.85rem;
            color: var(--text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .file-size {
            display: block;
            font-size: 0.75rem;
            color: var(--text-light);
            margin-top: 5px;
        }
        
        .preview-card {
            border: 2px solid #e0e0e0;
            border-radius: 15px;
            overflow: hidden;
            background: white;
        }
        
        .preview-card .preview-image {
            height: 200px;
            background: var(--light-color);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: var(--text-light);
        }
        
        .preview-card .preview-image i {
            font-size: 60px;
            margin-bottom: 15px;
        }
        
        .preview-info {
            padding: 25px;
        }
        
        .preview-info h4 {
            color: var(--secondary-color);
            margin-bottom: 15px;
        }
        
        .preview-info p {
            color: var(--text-light);
            line-height: 1.6;
            margin-bottom: 20px;
        }
        
        .preview-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }
        
        .preview-tag {
            background-color: var(--light-color);
            color: var(--text-color);
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.85rem;
        }
        
        .form-actions {
            display: flex;
            gap: 20px;
            margin-top: 40px;
            padding-top: 30px;
            border-top: 1px solid #eee;
        }
        
        .btn-primary, .btn-secondary {
            padding: 15px 40px;
            border-radius: 12px;
            font-family: 'Cairo', sans-serif;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            border: none;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
        }
        
        .btn-primary:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(139, 115, 85, 0.3);
        }
        
        .btn-secondary {
            background-color: var(--light-color);
            color: var(--text-color);
        }
        
        .btn-secondary:hover {
            background-color: #e0e0e0;
        }
        
        .form-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
        }
        
        .form-section {
            background: #fafafa;
            padding: 25px;
            border-radius: 15px;
            border: 1px solid #eee;
        }
        
        .form-section h3 {
            color: var(--secondary-color);
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .form-section h3 i {
            color: var(--primary-color);
        }
        
        .form-row {
            display: flex;
            gap: 20px;
        }
        
        .form-row .form-group {
            flex: 1;
        }
        
        .help-text {
            display: block;
            margin-top: 8px;
            color: var(--text-light);
            font-size: 0.85rem;
        }
    `;
    document.head.appendChild(style);
});