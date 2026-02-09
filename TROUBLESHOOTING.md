# 🔧 دليل حل مشاكل التسجيل في الكورسات

## المشكلة: "حدث خطأ أثناء التسجيل"

### الخطوة 1: افتح Console في المتصفح

1. **اضغط F12** (أو كليك يمين → Inspect)
2. **اختر تبويب Console**
3. **سجّل في كورس مرة أخرى**
4. **شاهد الرسائل**

---

## 🔍 فحص الأخطاء

### خطأ: "Supabase library not loaded"

**السبب:** Supabase CDN غير محمّل

**الحل:**
1. افتح ملف `pages/courses.html`
2. تأكد من وجود هذا السطر في `<head>`:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

---

### خطأ: "relation 'course_enrollments' does not exist" (42P01)

**السبب:** الجدول غير موجود في Supabase

**الحل:**
1. افتح [Supabase Dashboard](https://supabase.com/dashboard)
2. اختر مشروعك
3. اذهب إلى **SQL Editor**
4. افتح ملف `supabase-complete-schema.sql`
5. انسخ **كل** المحتوى
6. الصقه في SQL Editor
7. اضغط **Run** أو **F5**
8. انتظر حتى تظهر "Success"
9. اذهب إلى **Table Editor**
10. تأكد من وجود جدول `course_enrollments`

---

### خطأ: "new row violates row-level security policy" (42501)

**السبب:** Row Level Security (RLS) بيمنع الإدراج

**الحل:**

#### الطريقة 1: التأكد من Policies
1. في Supabase Dashboard
2. اذهب إلى **Table Editor**
3. اختر جدول `course_enrollments`
4. اضغط على **RLS** بجانب اسم الجدول
5. تأكد من وجود Policy اسمها "Allow public course enrollments"
6. إذا مش موجودة، شغّل هذا SQL:

```sql
-- Enable RLS
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;

-- Create policy for public inserts
CREATE POLICY "Allow public course enrollments" 
ON course_enrollments
FOR INSERT
TO public
WITH CHECK (true);
```

#### الطريقة 2: تعطيل RLS مؤقتاً (للتجربة فقط)
```sql
ALTER TABLE course_enrollments DISABLE ROW LEVEL SECURITY;
```
⚠️ **تحذير:** لا تترك RLS معطّل في production!

---

### خطأ: "Invalid API key"

**السبب:** المفاتيح غلط أو انتهت صلاحيتها

**الحل:**
1. افتح Supabase Dashboard
2. اذهب إلى **Settings** → **API**
3. انسخ:
   - **Project URL**
   - **anon public key**
4. افتح ملف `js/course-enrollment.js`
5. حدّث المفاتيح:

```javascript
const SUPABASE_URL = 'YOUR_PROJECT_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
```

---

### خطأ: "Failed to fetch" أو "Network Error"

**السبب:** مشكلة في الاتصال بالإنترنت أو CORS

**الحل:**
1. تأكد من اتصالك بالإنترنت
2. جرّب refresh الصفحة (Ctrl+F5)
3. امسح cache المتصفح
4. إذا الموقع على localhost، تأكد إنك فاتح الموقع من:
   - Live Server (VS Code)
   - أو أي local server
   - **مش** بفتح ملف HTML مباشرة من الفولدر

---

## ✅ خطوات التحقق الكاملة

### 1. تحقق من Supabase Dashboard

```sql
-- في SQL Editor، شغّل هذا:
SELECT * FROM course_enrollments LIMIT 1;
```

- ✅ إذا اشتغل: الجدول موجود
- ❌ إذا error: الجدول مش موجود، شغّل schema.sql

### 2. تحقق من Policies

```sql
-- شاهد جميع الـ policies:
SELECT * FROM pg_policies WHERE tablename = 'course_enrollments';
```

يجب أن ترى policy اسمها "Allow public course enrollments"

### 3. جرّب Insert يدوي

```sql
-- حاول تضيف سجل يدوي:
INSERT INTO course_enrollments (
    course_name, 
    student_name, 
    student_email, 
    student_phone, 
    status
) VALUES (
    'اختبار', 
    'أحمد محمد', 
    'test@test.com', 
    '01012345678', 
    'pending'
);
```

- ✅ إذا اشتغل: المشكلة في الكود
- ❌ إذا error: المشكلة في Database/Policies

---

## 🐛 Debug Mode

أضف هذا الكود في `course-enrollment.js` للـ debugging:

```javascript
// بعد السطر 21 في initializeSupabase()
console.log('=== SUPABASE DEBUG INFO ===');
console.log('URL:', SUPABASE_URL);
console.log('Key length:', SUPABASE_ANON_KEY.length);
console.log('Supabase client:', supabaseClient);
console.log('=========================');
```

---

## 📞 خطوات الدعم

إذا جربت كل شيء ولسه المشكلة موجودة:

1. افتح Console (F12)
2. صوّر screenshot للأخطاء
3. صوّر screenshot من Supabase Table Editor
4. تأكد من:
   - [ ] Supabase CDN محمّل
   - [ ] الجدول موجود
   - [ ] RLS Policy موجودة
   - [ ] المفاتيح صحيحة
   - [ ] الإنترنت شغال

---

## 🔄 إعادة التثبيت الكاملة

إذا عاوز تبدأ من الصفر:

### 1. امسح الجداول القديمة
```sql
DROP TABLE IF EXISTS course_enrollments CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;
```

### 2. شغّل Schema من جديد
افتح `supabase-complete-schema.sql` وشغّل كل المحتوى

### 3. تحقق من النتيجة
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
```

يجب أن ترى:
- course_enrollments
- contact_messages

---

## 📊 اختبار سريع

افتح Console وشغّل:

```javascript
// اختبار Supabase
console.log('Testing Supabase...');
console.log('Client:', window.supabaseClient ? 'OK ✅' : 'NOT FOUND ❌');

// اختبار الاتصال
if (window.supabaseClient) {
    supabaseClient.from('course_enrollments')
        .select('count')
        .limit(1)
        .then(result => {
            if (result.error) {
                console.error('Connection ERROR ❌:', result.error);
            } else {
                console.log('Connection OK ✅');
            }
        });
}
```

---

## ✨ الحل السريع (Quick Fix)

إذا عاجل وعاوز حل سريع:

1. **عطّل RLS مؤقتاً:**
```sql
ALTER TABLE course_enrollments DISABLE ROW LEVEL SECURITY;
```

2. **جرّب التسجيل**

3. **إذا اشتغل**: المشكلة في RLS، ارجع فعّلها وضبط policies:
```sql
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts" 
ON course_enrollments FOR INSERT 
TO anon, public 
WITH CHECK (true);
```

---

**ملاحظة:** هذا الدليل يغطي 99% من المشاكل المحتملة. إذا لسه في مشكلة، ابعت رسالة المشكلة الكاملة من Console.
