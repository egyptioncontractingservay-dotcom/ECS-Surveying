// ============================================
// Course Enrollment with Supabase Integration
// ============================================

// Supabase Configuration
const SUPABASE_URL = 'https://eoullpkxydcsbiseszmx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdWxscGt4eWRjc2Jpc2Vzem14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNzI0NDIsImV4cCI6MjA4NTk0ODQ0Mn0.dQgbztb9Gdelg8nEwNYY33N-4xY9svylEJuAaiCDtWc';

// Initialize Supabase Client
let supabaseClient;

// Initialize Supabase when script loads
document.addEventListener('DOMContentLoaded', function() {
    initializeSupabase();
});

function initializeSupabase() {
    try {
        // Check if Supabase library is loaded
        if (typeof window.supabase === 'undefined') {
            console.error('❌ Supabase library not loaded!');
            console.error('Please add this to your HTML: <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>');
            return;
        }
        
        // Create Supabase client
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase initialized successfully');
        console.log('URL:', SUPABASE_URL);
        
        // Test connection
        testSupabaseConnection();
    } catch (error) {
        console.error('❌ Error initializing Supabase:', error);
    }
}

// Test Supabase connection
async function testSupabaseConnection() {
    try {
        const { data, error } = await supabaseClient
            .from('course_enrollments')
            .select('count')
            .limit(1);
        
        if (error) {
            console.error('❌ Supabase connection test failed:', error.message);
            console.error('Error details:', error);
        } else {
            console.log('✅ Supabase connection successful');
        }
    } catch (error) {
        console.error('❌ Connection test error:', error);
    }
}

// ============================================
// Enrollment Modal Functions
// ============================================

function enrollCourse(courseName) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('enrollmentModal');
    
    if (!modal) {
        createEnrollmentModal();
        modal = document.getElementById('enrollmentModal');
    }
    
    // Set course name
    document.getElementById('modalCourseName').textContent = courseName;
    document.getElementById('courseNameInput').value = courseName;
    
    // Reset form
    document.getElementById('enrollmentForm').reset();
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('enrollmentForm').style.display = 'block';
    
    // Show modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function createEnrollmentModal() {
    const modalHTML = `
        <div id="enrollmentModal" class="enrollment-modal">
            <div class="modal-content">
                <button class="modal-close" onclick="closeEnrollmentModal()">
                    <i class="fas fa-times"></i>
                </button>
                
                <h2>التسجيل في كورس <span id="modalCourseName" style="color: var(--cyan);"></span></h2>
                
                <form id="enrollmentForm" onsubmit="handleEnrollmentSubmit(event)">
                    <input type="hidden" id="courseNameInput" name="courseName">
                    
                    <div class="form-group">
                        <label for="studentName">
                            <i class="fas fa-user"></i> الاسم الكامل *
                        </label>
                        <input type="text" id="studentName" name="studentName" required placeholder="أدخل اسمك الكامل">
                    </div>
                    
                    <div class="form-group">
                        <label for="studentEmail">
                            <i class="fas fa-envelope"></i> البريد الإلكتروني *
                        </label>
                        <input type="email" id="studentEmail" name="studentEmail" required placeholder="example@email.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="studentPhone">
                            <i class="fas fa-phone"></i> رقم الهاتف *
                        </label>
                        <input type="tel" id="studentPhone" name="studentPhone" required placeholder="01xxxxxxxxx">
                    </div>
                    
                    <div class="form-group">
                        <label for="studentAge">
                            <i class="fas fa-birthday-cake"></i> العمر
                        </label>
                        <input type="number" id="studentAge" name="studentAge" min="15" max="100" placeholder="اختياري">
                    </div>
                    
                    <div class="form-group">
                        <label for="studentNotes">
                            <i class="fas fa-comment"></i> ملاحظات إضافية
                        </label>
                        <textarea id="studentNotes" name="studentNotes" rows="3" placeholder="أي ملاحظات أو أسئلة (اختياري)"></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-submit">
                            <i class="fas fa-check"></i> تأكيد التسجيل
                        </button>
                        <button type="button" class="btn-cancel" onclick="closeEnrollmentModal()">
                            <i class="fas fa-times"></i> إلغاء
                        </button>
                    </div>
                </form>
                
                <div id="successMessage" class="success-message" style="display: none;">
                    <div class="success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3>تم التسجيل بنجاح!</h3>
                    <p>شكراً لتسجيلك في الكورس. سنتواصل معك قريباً عبر البريد الإلكتروني أو الهاتف.</p>
                    <button class="btn-submit" onclick="closeEnrollmentModal()">
                        <i class="fas fa-home"></i> حسناً
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeEnrollmentModal() {
    const modal = document.getElementById('enrollmentModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('enrollmentModal');
    if (event.target === modal) {
        closeEnrollmentModal();
    }
});

// ============================================
// Form Submission Handler
// ============================================

async function handleEnrollmentSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonHTML = submitButton.innerHTML;
    
    console.log('📝 Form submission started...');
    
    // Get form data
    const formData = {
        course_name: document.getElementById('courseNameInput').value,
        student_name: document.getElementById('studentName').value,
        student_email: document.getElementById('studentEmail').value,
        student_phone: document.getElementById('studentPhone').value,
        student_age: document.getElementById('studentAge').value || null,
        student_notes: document.getElementById('studentNotes').value || null,
        enrollment_date: new Date().toISOString(),
        status: 'pending'
    };
    
    console.log('Form data:', formData);
    
    // Validate phone number (Egyptian format)
    const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
    const cleanPhone = formData.student_phone.replace(/\s/g, '');
    
    if (!phoneRegex.test(cleanPhone)) {
        console.warn('⚠️ Invalid phone number:', formData.student_phone);
        showNotification('من فضلك أدخل رقم هاتف صحيح (يبدأ بـ 010, 011, 012, أو 015)', 'error');
        return;
    }
    
    // Clean phone number
    formData.student_phone = cleanPhone;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التسجيل...';
    
    try {
        // Check if Supabase is initialized
        if (!supabaseClient) {
            console.error('❌ Supabase client not initialized');
            throw new Error('قاعدة البيانات غير متصلة. من فضلك أعد تحميل الصفحة.');
        }
        
        console.log('🔄 Sending data to Supabase...');
        
        // Insert data into Supabase
        const { data, error } = await supabaseClient
            .from('course_enrollments')
            .insert([formData])
            .select();
        
        if (error) {
            console.error('❌ Supabase error:', error);
            console.error('Error code:', error.code);
            console.error('Error message:', error.message);
            console.error('Error details:', error.details);
            console.error('Error hint:', error.hint);
            
            // More specific error messages
            if (error.code === '42P01') {
                throw new Error('جدول course_enrollments غير موجود. من فضلك شغّل ملف SQL في Supabase أولاً.');
            } else if (error.code === '42501') {
                throw new Error('لا توجد صلاحيات للإضافة. تحقق من RLS policies في Supabase.');
            } else {
                throw new Error(error.message || 'حدث خطأ في قاعدة البيانات');
            }
        }
        
        console.log('✅ Enrollment successful:', data);
        
        // Show success message
        form.style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        // Show notification
        showNotification('تم التسجيل بنجاح! سنتواصل معك قريباً.', 'success');
        
    } catch (error) {
        console.error('❌ Error enrolling in course:', error);
        
        // Show user-friendly error message
        const errorMessage = error.message || 'حدث خطأ أثناء التسجيل. من فضلك حاول مرة أخرى أو اتصل بنا.';
        showNotification(errorMessage, 'error');
    } finally {
        // Restore button state
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHTML;
    }
}

// ============================================
// Notification System
// ============================================

function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ============================================
// Make functions globally available
// ============================================

window.enrollCourse = enrollCourse;
window.closeEnrollmentModal = closeEnrollmentModal;
window.handleEnrollmentSubmit = handleEnrollmentSubmit;
