-- ============================================
-- ECS Database Schema for Supabase
-- جدول الرسائل الواردة من نموذج التواصل
-- ============================================

-- حذف الجدول إذا كان موجوداً (اختياري)
-- DROP TABLE IF EXISTS message CASCADE;

-- إنشاء جدول الرسائل
CREATE TABLE IF NOT EXISTS message (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- إضافة تعليقات على الأعمدة
COMMENT ON TABLE message IS 'جدول الرسائل الواردة من نموذج التواصل';
COMMENT ON COLUMN message.id IS 'معرف فريد للرسالة';
COMMENT ON COLUMN message.name IS 'اسم المرسل';
COMMENT ON COLUMN message.email IS 'البريد الإلكتروني للمرسل';
COMMENT ON COLUMN message.phone IS 'رقم هاتف المرسل';
COMMENT ON COLUMN message.subject IS 'موضوع الرسالة';
COMMENT ON COLUMN message.message IS 'نص الرسالة';
COMMENT ON COLUMN message.created_at IS 'تاريخ ووقت إرسال الرسالة';

-- إنشاء فهارس لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_message_created_at ON message(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_message_email ON message(email);
CREATE INDEX IF NOT EXISTS idx_message_name ON message(name);

-- تفعيل Row Level Security
ALTER TABLE message ENABLE ROW LEVEL SECURITY;

-- حذف السياسات القديمة إن وجدت
DROP POLICY IF EXISTS "Enable read access for all users" ON message;
DROP POLICY IF EXISTS "Enable insert for all users" ON message;
DROP POLICY IF EXISTS "Enable delete for all users" ON message;
DROP POLICY IF EXISTS "Enable update for all users" ON message;

-- سياسة للقراءة (الجميع يمكنهم قراءة الرسائل)
CREATE POLICY "Enable read access for all users" 
ON message FOR SELECT 
USING (true);

-- سياسة للإضافة (الجميع يمكنهم إضافة رسائل جديدة)
CREATE POLICY "Enable insert for all users" 
ON message FOR INSERT 
WITH CHECK (true);

-- سياسة للحذف (الجميع يمكنهم حذف الرسائل)
-- ملاحظة: في الإنتاج، يفضل تقييد هذه الصلاحية للمسؤولين فقط
CREATE POLICY "Enable delete for all users" 
ON message FOR DELETE 
USING (true);

-- سياسة للتحديث (الجميع يمكنهم تحديث الرسائل)
-- ملاحظة: في الإنتاج، يفضل تقييد هذه الصلاحية للمسؤولين فقط
CREATE POLICY "Enable update for all users" 
ON message FOR UPDATE 
USING (true);

-- إضافة بيانات تجريبية (اختياري - يمكن حذف هذا القسم)
-- INSERT INTO message (name, email, phone, subject, message) VALUES
-- ('أحمد محمد', 'ahmed@example.com', '01012345678', 'استفسار عن الخدمات', 'أود معرفة المزيد عن خدمات المساحة'),
-- ('فاطمة علي', 'fatma@example.com', '01098765432', 'طلب عرض سعر', 'أحتاج عرض سعر لمشروع مساحة أرض'),
-- ('محمود حسن', 'mahmoud@example.com', '01123456789', 'سؤال عن الدورات', 'ما هي الدورات المتاحة حالياً؟');

-- التحقق من إنشاء الجدول
SELECT 
    table_name, 
    column_name, 
    data_type, 
    is_nullable
FROM information_schema.columns
WHERE table_name = 'message'
ORDER BY ordinal_position;

-- عرض السياسات المطبقة
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE tablename = 'message';
