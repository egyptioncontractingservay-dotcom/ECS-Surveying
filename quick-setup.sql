-- ============================================
-- QUICK SETUP - ECS Course Enrollments
-- نسخة سريعة ومبسطة للتجربة
-- ============================================

-- 1. إنشاء الجدول
CREATE TABLE IF NOT EXISTS course_enrollments (
    id BIGSERIAL PRIMARY KEY,
    course_name TEXT NOT NULL,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    student_phone TEXT NOT NULL,
    student_age INTEGER,
    student_notes TEXT,
    enrollment_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. تعطيل RLS مؤقتاً للتجربة
ALTER TABLE course_enrollments DISABLE ROW LEVEL SECURITY;

-- ============================================
-- تم! الآن جرّب التسجيل في الموقع
-- ============================================

-- للتحقق من البيانات:
-- SELECT * FROM course_enrollments ORDER BY created_at DESC;

-- ============================================
-- ملاحظة مهمة:
-- هذا الإعداد للتجربة فقط بدون RLS
-- بعد التأكد من أن التسجيل يعمل، 
-- استخدم الملف الكامل supabase-complete-schema.sql
-- ============================================
