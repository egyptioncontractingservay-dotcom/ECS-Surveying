# دليل البدء السريع - ECS Website

## ⚡ البدء في 5 دقائق

### الخطوة 1️⃣: إعداد Supabase
1. افتح [Supabase Dashboard](https://app.supabase.com)
2. اذهب إلى **SQL Editor**
3. انسخ محتوى ملف `supabase-schema.sql`
4. الصق الكود واضغط **Run**
5. تحقق من ظهور جدول `message` في قسم **Table Editor**

### الخطوة 2️⃣: اختبار الموقع محلياً
1. افتح ملف `index.html` في المتصفح
2. اذهب إلى قسم "تواصل معنا"
3. املأ النموذج واضغط "إرسال"
4. يجب أن تظهر رسالة نجاح

### الخطوة 3️⃣: اختبار لوحة التحكم
1. افتح `pages/admin-supabase.html` في المتصفح
2. يجب أن تظهر الرسالة التي أرسلتها
3. جرب حذف الرسالة

### الخطوة 4️⃣: النشر
اختر طريقة النشر المناسبة:

#### A) Netlify (الأسهل - موصى به)
```bash
# 1. سجل في Netlify
# 2. اسحب وأفلت مجلد المشروع على netlify.com/drop
# 3. انتظر دقيقة واحدة
# 4. موقعك جاهز! 🎉
```

#### B) GitHub Pages
```bash
# 1. أنشئ حساب GitHub إن لم يكن لديك
# 2. أنشئ مستودع جديد
# 3. ارفع الملفات
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main

# 4. فعّل GitHub Pages من Settings > Pages
# 5. اختر branch: main
# 6. احفظ
```

#### C) Vercel
```bash
# 1. سجل في vercel.com
# 2. اضغط "Import Project"
# 3. اختر المجلد أو GitHub repo
# 4. اضغط "Deploy"
```

## 🎯 روابط مهمة

بعد النشر ستكون الروابط:
- **الموقع الرئيسي**: `https://your-site.com`
- **لوحة التحكم**: `https://your-site.com/pages/admin-supabase.html`

## ✅ قائمة التحقق

- [ ] تم إنشاء جدول message في Supabase
- [ ] تم اختبار النموذج محلياً
- [ ] تم اختبار لوحة التحكم محلياً
- [ ] تم النشر على Netlify/Vercel/GitHub Pages
- [ ] تم اختبار الموقع المنشور

## 🔒 حماية لوحة التحكم (اختياري)

أضف هذا الكود في بداية `admin-supabase.html` بعد `<body>`:

```html
<script>
document.addEventListener('DOMContentLoaded', function() {
    const password = prompt('أدخل كلمة المرور:');
    if (password !== 'YOUR_PASSWORD_HERE') {
        alert('كلمة مرور خاطئة!');
        window.location.href = '../index.html';
    }
});
</script>
```

غيّر `YOUR_PASSWORD_HERE` إلى كلمة المرور الخاصة بك.

## 🐛 حل المشكلات الشائعة

### مشكلة: "Failed to fetch"
**الحل**: تأكد من:
- الاتصال بالإنترنت
- صحة URL و Anon Key في `database-supabase.js`
- أن الموقع ليس file:// (استخدم localhost أو استضافة)

### مشكلة: لوحة التحكم فارغة
**الحل**: 
- افتح Console (F12)
- تحقق من وجود أخطاء
- تأكد من وجود بيانات في جدول message في Supabase

### مشكلة: CORS Error
**الحل**: استخدم استضافة ويب (Netlify/Vercel/GitHub Pages) بدلاً من file://

## 📞 الدعم

إذا واجهت أي مشكلة:
1. افتح Console في المتصفح (F12)
2. تحقق من الأخطاء الظاهرة
3. راجع ملف README-SUPABASE.md للتفاصيل

## 🎉 تهانينا!

موقعك الآن جاهز ويعمل مع قاعدة بيانات Supabase!

---
**نصيحة:** احفظ بيانات Supabase (URL و Anon Key) في مكان آمن
