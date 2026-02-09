# 🚀 موقع ECS - النسخة المحدثة

موقع الشركة المصرية للمقاولات والمساحة (ECS) مع نظام تسجيل حقيقي في الكورسات باستخدام Supabase.

## ✨ التحديثات الجديدة

### 1. القائمة الجانبية للموبايل في جميع الصفحات ✅
- تظهر القائمة الجانبية تلقائياً على الموبايل في كل صفحات الموقع
- تصميم سلس وسهل الاستخدام
- إغلاق تلقائي عند الضغط على أي رابط
- overlay يغطي الشاشة عند فتح القائمة

### 2. تحسينات الـ Responsive Design ✅
- تصميم محسّن بالكامل للموبايل
- أحجام خطوط مناسبة لجميع الشاشات
- مسافات وتباعد مثالي
- تجربة استخدام ممتازة على جميع الأجهزة

### 3. نظام التسجيل الحقيقي في الكورسات ✅
- اتصال مباشر مع Supabase
- حفظ بيانات الطلاب في قاعدة البيانات
- نموذج تسجيل احترافي ومنظم
- إشعارات وتأكيدات للمستخدم
- Validation كامل للبيانات المدخلة

## 📁 الملفات الجديدة

```
ECS-Website/
├── js/
│   ├── course-enrollment.js        # نظام التسجيل في الكورسات (جديد)
│   └── mobile-menu.js              # القائمة الجانبية (محدث)
├── css/
│   ├── enrollment-modal.css        # تنسيقات نموذج التسجيل (جديد)
│   └── responsive.css              # محدث بتحسينات الموبايل
├── supabase-complete-schema.sql    # قاعدة البيانات الكاملة (جديد)
└── README-SETUP.md                 # هذا الملف
```

## 🎯 خطوات التشغيل

### الخطوة 1: إعداد Supabase

1. **افتح Supabase Dashboard**
   - اذهب إلى [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - اختر مشروعك

2. **شغّل ملف SQL**
   - من القائمة الجانبية، اختر **SQL Editor**
   - افتح ملف `supabase-complete-schema.sql`
   - انسخ المحتوى بالكامل
   - الصقه في SQL Editor
   - اضغط **Run** أو **F5**

3. **تأكد من إنشاء الجداول**
   - اذهب إلى **Table Editor**
   - يجب أن تشاهد جدولين:
     * `course_enrollments` - تسجيلات الكورسات
     * `contact_messages` - رسائل التواصل

### الخطوة 2: التأكد من المفاتيح

المفاتيح موجودة بالفعل في الملفات:
```javascript
SUPABASE_URL: https://eoullpkxydcsbiseszmx.supabase.co
SUPABASE_ANON_KEY: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### الخطوة 3: رفع الموقع

1. **رفع جميع الملفات** على سيرفر الاستضافة
2. **أو فتح الموقع محلياً**:
   ```bash
   # افتح index.html في المتصفح
   # أو استخدم Live Server في VS Code
   ```

### الخطوة 4: الاختبار

1. ✅ افتح صفحة الكورسات
2. ✅ اضغط على "التسجيل في الكورس"
3. ✅ املأ البيانات واضغط "تأكيد التسجيل"
4. ✅ تحقق من Supabase Dashboard أن البيانات اتحفظت

## 📊 بنية قاعدة البيانات

### جدول course_enrollments

| العمود | النوع | الوصف |
|--------|------|-------|
| id | BIGSERIAL | معرف تلقائي |
| course_name | TEXT | اسم الكورس |
| student_name | TEXT | اسم الطالب |
| student_email | TEXT | البريد الإلكتروني |
| student_phone | TEXT | رقم الهاتف |
| student_age | INTEGER | العمر (اختياري) |
| student_notes | TEXT | ملاحظات (اختياري) |
| enrollment_date | TIMESTAMPTZ | تاريخ التسجيل |
| status | TEXT | pending / confirmed / cancelled / completed |
| created_at | TIMESTAMPTZ | تاريخ الإنشاء |
| updated_at | TIMESTAMPTZ | تاريخ آخر تحديث |

### جدول contact_messages

| العمود | النوع | الوصف |
|--------|------|-------|
| id | BIGSERIAL | معرف تلقائي |
| name | TEXT | الاسم |
| email | TEXT | البريد الإلكتروني |
| phone | TEXT | رقم الهاتف |
| subject | TEXT | الموضوع |
| message | TEXT | الرسالة |
| is_read | BOOLEAN | هل تم قراءتها |
| created_at | TIMESTAMPTZ | تاريخ الإنشاء |
| updated_at | TIMESTAMPTZ | تاريخ آخر تحديث |

## 🎨 التحسينات على التصميم

### القائمة الجانبية
- ✅ زر menu واضح في الأعلى
- ✅ انزلاق سلس من اليمين
- ✅ خلفية شفافة مع overlay
- ✅ إغلاق بزر X أو الضغط خارج القائمة

### نموذج التسجيل
- ✅ تصميم عصري وجذاب
- ✅ حقول منظمة مع أيقونات
- ✅ رسالة نجاح مع أيقونة ✓
- ✅ إشعارات منبثقة
- ✅ تجاوب كامل مع الموبايل

### الموبايل
- ✅ خطوط واضحة وقابلة للقراءة
- ✅ أزرار كبيرة وسهلة الضغط
- ✅ مسافات مريحة بين العناصر
- ✅ Scrolling سلس

## 🔍 مشاهدة البيانات

### من Supabase Dashboard:
1. افتح **Table Editor**
2. اختر **course_enrollments**
3. شاهد جميع التسجيلات

### استعلامات SQL مفيدة:

```sql
-- كل التسجيلات المعلقة
SELECT * FROM course_enrollments 
WHERE status = 'pending' 
ORDER BY created_at DESC;

-- عدد التسجيلات لكل كورس
SELECT course_name, COUNT(*) as total
FROM course_enrollments 
GROUP BY course_name;

-- التسجيلات الأخيرة (آخر 7 أيام)
SELECT * FROM course_enrollments 
WHERE enrollment_date >= NOW() - INTERVAL '7 days';

-- الرسائل غير المقروءة
SELECT * FROM contact_messages 
WHERE is_read = FALSE;
```

## 🔐 الأمان والخصوصية

- ✅ Row Level Security (RLS) مفعّل
- ✅ السماح بالإدراج للجميع (للتسجيلات العامة)
- ✅ القراءة والتعديل للمستخدمين المصرح لهم فقط
- ✅ Validation للبيانات قبل الإرسال
- ✅ حماية من SQL Injection

## 📱 المتصفحات المدعومة

- ✅ Chrome / Edge (آخر إصدارين)
- ✅ Firefox (آخر إصدارين)
- ✅ Safari (iOS + macOS)
- ✅ متصفحات الموبايل

## 🐛 حل المشاكل الشائعة

### المشكلة: "Supabase client not initialized"
**الحل:** تأكد من إضافة Supabase CDN script في HTML:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

### المشكلة: "Failed to insert data"
**الحل:** 
1. تحقق من تشغيل SQL schema في Supabase
2. تأكد من صحة المفاتيح
3. افحص console للأخطاء

### المشكلة: القائمة الجانبية لا تظهر
**الحل:**
1. تأكد من تحميل `mobile-menu.js`
2. افحص console للأخطاء
3. تأكد من وجود ملف `responsive.css`

### المشكلة: التسجيل لا يعمل
**الحل:**
1. افتح Console (F12)
2. شاهد الأخطاء
3. تأكد من:
   - Supabase script محمّل
   - المفاتيح صحيحة
   - الجداول موجودة في Supabase

## 📞 الدعم

في حالة وجود أي مشكلة:
1. افحص Console في المتصفح (F12)
2. تأكد من تشغيل ملف SQL
3. راجع الخطوات أعلاه
4. تحقق من اتصالك بالإنترنت

## 🎯 التطوير المستقبلي

يمكن إضافة:
- [ ] لوحة تحكم Admin
- [ ] إشعارات بالبريد الإلكتروني
- [ ] نظام دفع إلكتروني
- [ ] صفحة profile للطالب
- [ ] تقييمات ومراجعات
- [ ] Dashboard للإحصائيات

## 📝 الملاحظات المهمة

1. **المفاتيح موجودة في الكود** - في بيئة production، استخدم environment variables
2. **RLS مفعّل** - يحمي البيانات من الوصول غير المصرح
3. **التسجيل فوري** - البيانات تُحفظ مباشرة في Supabase
4. **الموبايل أولاً** - التصميم مُحسّن للموبايل أولاً

---

## ✅ قائمة التحقق النهائية

قبل إطلاق الموقع، تأكد من:

- [x] تشغيل SQL schema في Supabase
- [x] التأكد من المفاتيح
- [x] اختبار التسجيل في كورس
- [x] اختبار القائمة الجانبية على الموبايل
- [x] اختبار جميع الصفحات
- [x] فحص Console للأخطاء
- [x] اختبار على أجهزة مختلفة

---

صُنع بـ ❤️ للشركة المصرية للمقاولات والمساحة (ECS)

**النسخة:** 2.0 المحدثة
**التاريخ:** فبراير 2024
