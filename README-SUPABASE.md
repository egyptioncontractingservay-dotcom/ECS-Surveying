# موقع ECS - المصرية للمقاولات والمساحة
# الإصدار النهائي المتكامل مع Supabase

## 📋 نظرة عامة
موقع متكامل لشركة ECS متصل بقاعدة بيانات Supabase لإدارة الرسائل والبيانات.

## 🔧 متطلبات التشغيل
- متصفح ويب حديث (Chrome, Firefox, Edge)
- اتصال بالإنترنت
- حساب Supabase (مجاني)

## 📦 محتويات المشروع
```
ECS-Website-Enhanced/
├── index.html              # الصفحة الرئيسية
├── css/                    # ملفات التنسيق
├── js/                     # ملفات JavaScript
│   ├── database-supabase.js  # ملف قاعدة البيانات (جديد)
│   ├── earth.js
│   ├── chatbot.js
│   ├── enhancements.js
│   └── mobile-menu.js
├── images/                 # الصور والأيقونات
└── pages/                  # الصفحات الفرعية
    ├── admin-supabase.html  # لوحة التحكم (جديدة)
    ├── about.html
    ├── courses.html
    ├── login.html
    ├── signup.html
    └── software.html
```

## 🗄️ إعداد قاعدة البيانات Supabase

### الخطوة 1: إنشاء الجدول
قم بتنفيذ الكود SQL التالي في Supabase SQL Editor:

```sql
-- إنشاء جدول الرسائل
CREATE TABLE message (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- إضافة فهرس للبحث السريع
CREATE INDEX idx_message_created_at ON message(created_at DESC);
CREATE INDEX idx_message_email ON message(email);

-- تفعيل Row Level Security
ALTER TABLE message ENABLE ROW LEVEL SECURITY;

-- سياسة للقراءة (الجميع يمكنهم القراءة)
CREATE POLICY "Enable read access for all users" ON message
    FOR SELECT USING (true);

-- سياسة للإضافة (الجميع يمكنهم الإضافة)
CREATE POLICY "Enable insert for all users" ON message
    FOR INSERT WITH CHECK (true);

-- سياسة للحذف (الجميع يمكنهم الحذف - يمكن تعديلها للمسؤولين فقط)
CREATE POLICY "Enable delete for all users" ON message
    FOR DELETE USING (true);
```

### الخطوة 2: التحقق من البيانات
البيانات المستخدمة في المشروع:
- **URL**: https://eoullpkxydcsbiseszmx.supabase.co
- **Anon Key**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdWxscGt4eWRjc2Jpc2Vzem14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNzI0NDIsImV4cCI6MjA4NTk0ODQ0Mn0.dQgbztb9Gdelg8nEwNYY33N-4xY9svylEJuAaiCDtWc

## 🚀 طريقة النشر

### خيار 1: Netlify (موصى به)
1. قم برفع المشروع على GitHub
2. اذهب إلى [netlify.com](https://www.netlify.com)
3. اضغط "New site from Git"
4. اختر المستودع
5. اضغط "Deploy site"

### خيار 2: Vercel
1. قم برفع المشروع على GitHub
2. اذهب إلى [vercel.com](https://vercel.com)
3. اضغط "Import Project"
4. اختر المستودع
5. اضغط "Deploy"

### خيار 3: GitHub Pages
1. ارفع المشروع على GitHub
2. اذهب إلى Settings > Pages
3. اختر Branch: main
4. اضغط Save
5. الموقع سيكون متاح على: https://username.github.io/repo-name

### خيار 4: استضافة تقليدية (cPanel)
1. قم بضغط المجلد كملف ZIP
2. ارفع الملف إلى استضافتك
3. فك الضغط في مجلد public_html
4. الموقع سيكون جاهزاً

## 📱 الصفحات المتاحة

### الصفحة الرئيسية
- العنوان: `index.html`
- الوصف: الصفحة الرئيسية مع نموذج التواصل

### لوحة التحكم
- العنوان: `pages/admin-supabase.html`
- الوصف: عرض وإدارة الرسائل الواردة
- الوظائف:
  - عرض جميع الرسائل
  - حذف الرسائل
  - عرض الإحصائيات
  - تحديث تلقائي كل 30 ثانية

### صفحات أخرى
- من نحن: `pages/about.html`
- الكورسات: `pages/courses.html`
- البرامج: `pages/software.html`
- تسجيل الدخول: `pages/login.html`
- التسجيل: `pages/signup.html`

## 🔐 الأمان

### حماية لوحة التحكم
حالياً، لوحة التحكم مفتوحة للجميع. للحماية:

#### الطريقة 1: إضافة كلمة مرور بسيطة
أضف هذا الكود في بداية `admin-supabase.html`:

```javascript
// بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const password = prompt('أدخل كلمة المرور:');
    if (password !== 'كلمة_السر_الخاصة_بك') {
        alert('كلمة مرور خاطئة!');
        window.location.href = '../index.html';
    }
});
```

#### الطريقة 2: استخدام Supabase Auth
راجع توثيق Supabase لإضافة نظام تسجيل دخول كامل.

## 🎨 التخصيص

### تغيير الألوان
عدل ملف `css/main.css`:
```css
:root {
    --cyan: #00ffff;      /* اللون الأساسي */
    --dark: #0a0e27;      /* لون الخلفية */
    --gradient: linear-gradient(135deg, #00ffff 0%, #0080ff 100%);
}
```

### تغيير الصور
- الشعار: `images/logo.ico`
- صور المشاريع: `images/projects/`

## 📊 ميزات المشروع

### 1. نموذج التواصل
- إرسال الرسائل مباشرة إلى Supabase
- رسائل تأكيد للمستخدم
- معالجة الأخطاء

### 2. لوحة التحكم
- عرض جميع الرسائل
- حذف الرسائل
- إحصائيات فورية
- تحديث تلقائي
- تصميم متجاوب

### 3. تصميم حديث
- تأثيرات حركية (AOS)
- تصميم متجاوب
- ألوان جذابة
- أيقونات Font Awesome

## 🐛 حل المشكلات

### المشكلة: الرسائل لا تُرسل
**الحل:**
1. تأكد من اتصال الإنترنت
2. تحقق من أن جدول `message` موجود في Supabase
3. تحقق من صحة الـ URL والـ Anon Key
4. افتح Console في المتصفح وتحقق من الأخطاء

### المشكلة: لوحة التحكم فارغة
**الحل:**
1. تحقق من وجود رسائل في الجدول
2. تحقق من Console في المتصفح
3. تحقق من Row Level Security في Supabase

### المشكلة: خطأ CORS
**الحل:**
1. تأكد من أن الموقع مرفوع على استضافة (ليس file://)
2. تحقق من إعدادات CORS في Supabase

## 📞 الدعم الفني
- البريد الإلكتروني: support@ecs-egypt.com
- الهاتف: +20 XXX XXX XXXX

## 📝 الترخيص
جميع الحقوق محفوظة © 2024 ECS - المصرية للمقاولات والمساحة

## 🔄 التحديثات المستقبلية
- [ ] نظام تسجيل دخول للمسؤولين
- [ ] تصدير الرسائل إلى Excel
- [ ] إشعارات البريد الإلكتروني
- [ ] نظام الردود على الرسائل
- [ ] لوحة تحكم متقدمة مع رسوم بيانية

## ✅ قائمة التحقق قبل النشر
- [x] إنشاء جدول message في Supabase
- [x] اختبار نموذج التواصل
- [x] اختبار لوحة التحكم
- [ ] إضافة حماية للوحة التحكم
- [ ] تحديث معلومات الاتصال
- [ ] اختبار على أجهزة مختلفة
- [ ] تحسين SEO

---
**ملاحظة مهمة:** هذا المشروع جاهز للنشر الفوري ويعمل بشكل كامل مع Supabase!
