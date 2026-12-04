# دليل بناء الباك إند على Xano (Car Care)

هذا الدليل يوضح بالضبط كل الجداول (Database Tables) والـ API Endpoints المطلوب إنشاؤها في حسابك على **Xano** لتتطابق 100% مع كود الفرونت إند في [src/services/api.js](./src/services/api.js).

---

## 1. إعداد الـ Workspace وتفعيل Auth
1. أنشئ Workspace جديد على Xano (مثلاً باسم `Car Care`).
2. فعّل Authentication على جدول `user` الافتراضي.
3. تأكد من تفعيل **CORS** في إعدادات الـ API Group للسماح لرابط التطوير (`http://localhost:5173`) ورابط الإنتاج لاحقًا.

---

## 2. الجداول المطلوبة (Database Tables)

### أ) جدول `user` (جدول المستخدمين + الـ Auth)
| اسم العمود (Field) | النوع (Type) | ملاحظات |
|---|---|---|
| `name` | `text` | اسم المستخدم الكامل |
| `email` | `email` | فريد (Unique) لتسجيل الدخول |
| `password` | `password` | مشفر تلقائيًا في Xano |
| `role` | `text` أو `enum` | القيم: `customer`, `provider`, `admin` (الافتراضي `customer`) |
| `status` | `text` أو `enum` | القيم: `Active`, `Suspended` (الافتراضي `Active`) |
| `phone` | `text` | اختياري |
| `address` | `text` | اختياري |
| `bookings_count` | `integer` | الافتراضي `0` |

### ب) جدول `providers` (مقدمو الخدمات / المراكز)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `name` | `text` | اسم المركز (مثل: `AutoPro Care`) |
| `location` | `text` | العنوان/المدينة |
| `email` | `email` | اختياري |
| `services_count` | `integer` | الافتراضي `0` |
| `rating` | `decimal` | الافتراضي `5.0` |
| `status` | `text` أو `enum` | القيم: `Approved`, `Pending` (الافتراضي `Pending`) |
| `user_id` | `table ref -> user` | اختياري لربط المركز بحساب صاحبه |

### ج) جدول `categories` (تصنيفات الخدمات)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `name` | `text` | مثل: `Maintenance`, `Detailing` |
| `description` | `text` | وصف قصير للتصنيف |
| `services_count` | `integer` | الافتراضي `0` |

### د) جدول `services` (الخدمات)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `name` | `text` | اسم الخدمة |
| `category` | `text` | التصنيف |
| `price` | `decimal` | السعر رقم فقط (مثلاً `79`) |
| `duration` | `text` | المدة (مثلاً `1 hr`) |
| `status` | `text` أو `enum` | القيم: `Active`, `Pending`, `Draft`, `Inactive` |
| `provider` | `text` | اسم المركز المقدم للخدمة |
| `image_url` | `text` | رابط صورة اختياري |

### هـ) جدول `vehicles` (سيارات العملاء)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `user_id` | `table ref -> user` | يُملأ من `auth.id` عند الإضافة |
| `title` | `text` | مثل: `2022 Toyota Camry` |
| `plate` | `text` | رقم اللوحة |
| `color` | `text` | اللون |
| `mileage` | `text` | العداد (مثلاً `28,450 miles`) |
| `fuel` | `text` | الافتراضي `Gasoline` |
| `transmission` | `text` | الافتراضي `Automatic` |
| `last_serviced` | `text` | تاريخ آخر صيانة |
| `badge` | `text` | الافتراضي `Service up to date` |
| `image_url` | `text` | رابط صورة السيارة |

### و) جدول `bookings` (الحجوزات والمواعيد)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `booking_code` | `text` | مثل: `#CC-2051` |
| `customer_name` | `text` | اسم العميل |
| `user_email` | `email` | إيميل العميل لفلترة حجوزاته |
| `service_id` | `text` | معرف الخدمة |
| `service_name` | `text` | اسم الخدمة |
| `vehicle` | `text` | اسم/موديل السيارة |
| `provider` | `text` | اسم المركز |
| `date` | `text` | تاريخ الحجز (`YYYY-MM-DD`) |
| `time` | `text` | الوقت (مثلاً `10:00 AM`) |
| `total_price` | `decimal` | السعر الإجمالي |
| `reminder_months` | `integer` | عدد شهور التذكير التلقائي (0 = بدون) |
| `status` | `text` أو `enum` | القيم: `Pending`, `Confirmed`, `In progress`, `Completed`, `Cancelled` |
| `completed_at` | `text` | تاريخ إتمام الخدمة (اختياري) |
| `next_reminder_date` | `text` | تاريخ التذكير القادم (اختياري) |

### ز) جدول `reviews` (التقييمات)
| اسم العمود | النوع | ملاحظات |
|---|---|---|
| `customer_name` | `text` | اسم العميل |
| `provider_name` | `text` | اسم المركز |
| `date` | `text` | تاريخ التقييم |
| `booking_type` | `text` | الافتراضي `Verified booking` |
| `rating` | `integer` | من `1` إلى `5` |
| `status` | `text` أو `enum` | القيم: `Published`, `Flagged` |
| `comment` | `text` | نص التقييم |

---

## 3. الـ API Endpoints المطلوبة (داخل API Group واحد)

### 1) Auth Endpoints
| Method & Path | Authentication | المدخلات (Input) | المخرجات (Response) |
|---|---|---|---|
| `POST /auth/signup` | Public | `name`, `email`, `password` | `{ "authToken": "...", "user": { "id", "name", "email", "role" } }` |
| `POST /auth/login` | Public | `email`, `password` | `{ "authToken": "...", "user": { "id", "name", "email", "role" } }` |
| `GET /auth/me` | Required (Bearer) | — | `{ "id", "name", "email", "role", "status" }` |

> **ملاحظة أمان مهمة في `/auth/signup`:** لا تسمح بتحديد `role: "admin"` من التسجيل العام؛ اجعل الدور الافتراضي `customer` دائمًا (أو اسمح فقط بـ `customer` / `provider`)، وخصص ترقية `admin` فقط من `PATCH /users/{user_id}` بواسطة أدمن حالي أو من لوحة Xano مباشرة. وتأكد في `/auth/login` من إرجاع كائن `user` بجانب `authToken` (أو تفعيل `GET /auth/me` ليُرجع حقل `role`).

### 2) Services Endpoints
- `GET /services` (Public) -> يرجع مصفوفة الخدمات
- `POST /services` (Auth Required) -> ينشئ خدمة جديدة
- `PATCH /services/{services_id}` (Auth Required) -> يحدّث بيانات/حالة الخدمة
- `DELETE /services/{services_id}` (Auth Required) -> يحذف خدمة

### 3) Vehicles Endpoints
- `GET /vehicles` (Auth Required) -> يفضل فلترته بـ `user_id == auth.id` (ما لم يكن `admin`)
- `POST /vehicles` (Auth Required) -> يربط `user_id` بـ `auth.id` تلقائيًا
- `PATCH /vehicles/{vehicles_id}` (Auth Required) -> تعديل بيانات السيارة
- `DELETE /vehicles/{vehicles_id}` (Auth Required) -> حذف السيارة

### 4) Bookings Endpoints
- `GET /bookings` (Auth Required) -> يرجع الحجوزات (للعميل: حجوزاته، وللأدمن/المزود: الكل أو حجوزات المزود)
- `POST /bookings` (Auth Required) -> إنشاء حجز جديد
- `PATCH /bookings/{bookings_id}` (Auth Required) -> تحديث `status`, `completed_at`, `next_reminder_date`
- `DELETE /bookings/{bookings_id}` (Auth Required) -> حذف/إلغاء حجز

### 5) Reviews Endpoints
- `GET /reviews` (Public أو Auth) -> قائمة التقييمات
- `POST /reviews` (Auth Required) -> إضافة تقييم
- `PATCH /reviews/{reviews_id}` (Auth Required - Admin) -> تغيير `status` بين `Published` و`Flagged`

### 6) Categories, Users & Providers (Admin)
- `GET /categories`, `POST /categories`, `PATCH /categories/{categories_id}`, `DELETE /categories/{categories_id}`
- `GET /users`, `PATCH /users/{user_id}`
- `GET /providers`, `POST /providers`, `PATCH /providers/{providers_id}`

---

## 4. ربط الرابط بالمشروع فور الانتهاء
بعد ما تنشئ الـ API Group على Xano وتنسخ الـ **Base URL** الخاص بيه (بيكون شكله زي `https://xxxx-xxxx-xxxx.n7.xano.io/api:xxxxxxxx`):
1. انسخ ملف [`.env.example`](./.env.example) إلى `.env.local`.
2. ضع الرابط داخله:
   ```env
   VITE_XANO_API_URL=https://your-workspace.xano.io/api:your_api_group_id
   ```
3. أو ابعتلي الرابط هنا وأنا أربطه وأختبر كل الصفحات معاك فورًا.
