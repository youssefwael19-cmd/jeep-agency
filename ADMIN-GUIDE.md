# دليل تعديل موقع Jeep Agency

الدليل ده مكتوب لـ Youssef. أي تعديل في الموقع بيتم من ملفات JSON بسيطة في مجلد `data/`، أو من موقع GitHub مباشرة من غير أي برمجة.

> بعد أول ربط للمشروع بـ Vercel، أي حفظ (Commit) على فرع `main` بينشر الموقع تلقائيًا في خلال دقيقة تقريبًا.
> لو بتعدل من جهازك: نفّذ التعديلات ثم `git add . && git commit -m "Update data" && git push`، أو ارفع الملفات من GitHub بالضغط على **Edit this file** ثم **Commit changes**.

---

## 1) بيانات المحل والتواصل

افتح الملف `data/site.json`. القيم الحالية حقيقية:

```json
"whatsapp": "201000487600",
"whatsappIsPlaceholder": false,
"phoneDisplay": "+20 100 048 7600",
```

- `whatsapp`: الرقم بالصيغة الدولية، **بدون `+` وبدون مسافات أو شرطات**. رقم مصري يبدأ بـ `20` وبعده رقم الموبايل بدون الصفر: `01000487600` يبقى `201000487600`.
- `phoneDisplay`: الرقم بالشكل اللي يظهر بيه للعملاء، حاليًا `+20 100 048 7600`.
- `whatsappIsPlaceholder`: `false` لأن الرقم حقيقي. لو اتغيّر الرقم مؤقتًا لرقم تجريبي، خليها `true` عشان يظهر تنبيه.
- كل زراير واتساب في الموقع (الأزرار، الكروت، الفورم) بتقرأ من `whatsapp` تلقائيًا.

ممكن كمان تعدّل في نفس الملف:

- `brand.en` / `brand.ar`: اسم المحل (`Jeep Agency` / `وكالة الجيب`).
- `tagline.en` / `tagline.ar`: التاجلاين (`لأستيراد وتجارة قطع غيار السيارات`).
- `owner.en` / `owner.ar`: اسم المالك (`محمد وائل عبد المقصود`).
- `address.en` / `address.ar` و`postalCode`: العنوان والرمز البريدي.
- `mapUrl`: لينك جوجل مابس (زر "افتح الموقع على الخريطة").
- `mapEmbedQuery`: نص البحث اللي الخريطة المدمجة بتستخدمه (اسم المحل + العنوان).
- `hours.en` / `hours.ar`: المواعيد المكتوبة. `hoursSchedule`: `opens` و`closes` و`closedWeekday` و`timeZone` لحساب "مفتوح الآن".
- `payment.en` / `payment.ar`: طرق الدفع (إنستاباي والمحافظ الإلكترونية). **ممنوع إضافة الدفع بالكارت.**
- `deliveryNote.en` / `deliveryNote.ar`: التوصيل والشحن للخارج.
- `instagram`: لينك إنستجرام (اختياري، بيُستخدم في بيانات SEO المنظمة).
- `fitmentNote`: النص اللي بيظهر في صفحة القطعة تحت قائمة التوافق.

> **مهم:** أي تعديل لازم يفضل JSON صحيح. ممنوع كومنتات (`//`)، وممنوع فاصلة بعد آخر عنصر في القائمة أو الكائن. بعد التعديل راجع الملف على [jsonlint.com](https://jsonlint.com) أو شغّل `npm run build`.

---

## 2) إضافة قطعة جديدة للكتالوج

كل القطع في الملف `data/parts.json`. الملف عبارة عن قائمة `[ ... ]` وكل قطعة `{ ... }` وبينهم فاصلة `,`.

### الخطوة 1: افتح `data/parts.json`

على GitHub: افتح الملف واضغط علامة القلم ✏️ (Edit this file).

### الخطوة 2: انسخ قطعة موجودة والصقها

اختار أي قطعة شبه اللي عايز تضيفها، انسخ من `{` لحد `}` اللي بعدها، وحط فاصلة `,` بعد القطعة السابقة، والصق القطعة الجديدة قبل آخر `]`.

مثال قطعة جديدة:

```json
  {
    "id": "front-brake-pads-wrangler-jl",
    "partNumber": "JA-BRK-101",
    "name": { "en": "Front Brake Pads — Wrangler JL", "ar": "تيل فرامل أمامي — رانجلر JL" },
    "category": "brakes",
    "price": 1500,
    "featured": false,
    "keywords": "تيل فرامل فحمات رانجلر JL brakepad",
    "description": {
      "en": "Front brake pad set for Wrangler JL. Confirm fitment by VIN before ordering.",
      "ar": "طقم تيل فرامل أمامي لرانجلر JL. بنأكد التوافق برقم الشاسيه قبل الطلب."
    },
    "fitment": [
      { "model": "wrangler", "from": 2018, "to": null }
    ]
  }
```

### الخطوة 3: اشرح كل خانة

| الخانة | إيه هي؟ | مثال |
| --- | --- | --- |
| `id` | رابط القطعة. حروف إنجليزي صغيرة وأرقام وشرطات `-` فقط، و**مينفعش يتكرر**. | `front-brake-pads-wrangler-jl` |
| `partNumber` | رقم القطعة اللي هيظهر للعميل. | `JA-BRK-101` أو رقم OEM الحقيقي |
| `name.en` / `name.ar` | اسم القطعة بالإنجليزي وبالعربي. | `Front Brake Pads` / `تيل فرامل أمامي` |
| `category` | القسم. لازم يكون واحد من الـ IDs في الجدول تحت. | `brakes` |
| `price` | السعر بالجنيه المصري كرقم، أو `null` لو عايز تظهر "اسأل عن السعر". | `1500` أو `null` |
| `featured` | `true` عشان تظهر في "الأكثر طلبًا" في الرئيسية (أول 4 قطع featured)، أو `false`. | `true` |
| `keywords` | كلمات بحث إضافية بالعربي والإنجليزي (مرادفات، أسماء شائعة). اختياري بس مفيد جدًا. | `تيل فرامل فحمات brakepad` |
| `description.en` / `description.ar` | وصف قصير للقطعة. | `...` |
| `fitment` | الموديلات والسنين المتوافقة. إما `"all"` لكل الموديلات، أو قائمة زي المثال. | `"all"` أو `[ { "model": "wrangler", "from": 2018, "to": null } ]` |
| `image` | اختياري. مسار صورة حقيقية للقطعة. لو مش موجودة، هتستخدم صورة القسم تلقائيًا. | `/images/parts/brake-pads.jpg` |

### قواعد `fitment` (التوافق)

- `"fitment": "all"` → القطعة تظهر مع كل الموديلات.
- أو قائمة قواعد: `model` = معرف الموديل، `from` = أول سنة، `to` = آخر سنة أو `null` (يعني لحد النهارده).

```json
"fitment": [
  { "model": "wrangler", "from": 2007, "to": null },
  { "model": "grand-cherokee", "from": 2011, "to": 2021 }
]
```

- السنين **شاملة** (`from` و`to`).
- فلتر الكتالوج بيستخدم القواعد دي: لما العميل يختار موديل وسنة، القطعة تظهر بس لو الموديل والسنة داخلين في القاعدة.
- لو مش متأكد من التوافق بالتفصيل، اكتب `"fitment": "all"` ووضح في الوصف إن التوافق بيتأكد برقم الشاسيه.

### معرفات الأقسام (`category`)

| ID | القسم بالعربي | English |
| --- | --- | --- |
| `engine` | المحرك | Engine |
| `transmission` | ناقل الحركة | Transmission |
| `brakes` | الفرامل | Brakes |
| `suspension` | العفشة | Suspension |
| `filters` | الفلاتر | Filters |
| `body` | بودي السيارة | Body parts |
| `lights` | الإضاءة | Lights |
| `electrical` | الكهرباء | Electrical |
| `interior` | الصالون | Interior |
| `accessories` | الإكسسوارات | Accessories |
| `oils` | الزيوت والسوائل | Oils & fluids |

### معرفات الموديلات (`model`)

| ID | الموديل |
| --- | --- |
| `wrangler` | Wrangler / رانجلر |
| `grand-cherokee` | Grand Cherokee / جراند شيروكي |
| `cherokee` | Cherokee / شيروكي |
| `compass` | Compass / كومباس |
| `renegade` | Renegade / رينيجيد |
| `gladiator` | Gladiator / جلادياتور |
| `commander` | Commander / كوماندر |
| `liberty` | Liberty / ليبرتي |
| `patriot` | Patriot / باتريوت |
| `dodge` | Dodge / دودج (تشكيلة جزئية) |
| `ram` | RAM / رام (تشكيلة جزئية) |

### الخطوة 4: احفظ وراجع

1. اضغط **Commit changes**.
2. استنى نشر Vercel (حوالي دقيقة).
3. افتح `/ar/parts` وابحث عن اسم القطعة، أو شوفها في قسمها.
4. لو حصل خطأ في النشر، غالبًا فاصلة زيادة أو ناقصة أو قوس مش مقفول. راجع الملف على jsonlint.com.

---

## 3) حذف قطعة أو تعديلها

- **تعديل:** افتح `data/parts.json` وعدّل القيم مباشرة (السعر، الاسم، الوصف، `featured`، `fitment`).
- **حذف:** امسح الكائن `{ ... }` بالكامل، وخد بالك من الفاصلة: آخر عنصر في القائمة ميكونش بعده فاصلة.
- **إخفاء قطعة مؤقتًا (نفدت من المخزون):** غيّر `price` إلى `null` واكتب في الوصف "اسأل عن التوفر"، أو امسح القطعة من الملف لحد ما تتوفر تاني.

### إضافة صورة حقيقية لقطعة

1. سمّي الصورة بحروف إنجليزي صغيرة، مثال `brake-pads-wrangler.jpg`، ويفضل مقاس 1200×900 بكسل أو أقل من 300 كيلوبايت.
2. ارفعها في مجلد `public/images/parts/` على GitHub (Add file → Upload files).
3. في `data/parts.json` أضف للقطعة: `"image": "/images/parts/brake-pads-wrangler.jpg"`.

---

## 4) تعديل الأقسام والموديلات

### الأقسام: `data/categories.json`

كل قسم فيه:

```json
{
  "id": "brakes",
  "name": { "en": "Brakes", "ar": "الفرامل" },
  "image": "/images/categories/brakes.svg",
  "blurb": { "en": "...", "ar": "..." }
}
```

- **لإضافة قسم جديد:** ضيف كائن جديد بنفس الشكل، واختار `id` جديد، وحط صورة في `public/images/categories/` (أو استخدم صورة موجودة مؤقتًا). ضيف القسم في `data/parts.json` للقطع اللي تخصه.
- **ترتيب الأقسام في الرئيسية:** نفس ترتيبها في الملف. أول قسم هو البطاقة الكبيرة.
- عدد القطع في كل بطاقة بيتحسب تلقائيًا.

### الموديلات: `data/models.json`

```json
{
  "id": "wrangler",
  "name": { "en": "Wrangler", "ar": "رانجلر" },
  "years": { "from": 2006, "to": null },
  "onRequest": false,
  "partial": false,
  "blurb": { "en": "...", "ar": "..." }
}
```

- `years.to`: `null` يعني "لحد النهارده".
- `onRequest: true`: تظهر علامة "بالطلب" وزرار "اسأل عن التوفر" في اختيار الموديل.
- `partial: true`: تظهر ملاحظة "تشكيلة جزئية" (مستخدمة حاليًا مع دودج ورام لأن التشكيلة مش كاملة).
- لو أضفت موديل جديد، استخدم نفس الـ `id` في `fitment` في `data/parts.json`.

---

## 5) الأسعار

- `"price": null` → الموقع يكتب **"اسأل عن السعر"**.
- `"price": 1500` → الموقع يكتب **1,500 ج.م** بالعربي و **1,500 EGP** بالإنجليزي.
- لو السعر بالدولار مثلًا، أضف `"currency": "USD"` جوه نفس القطعة.
- مفيش أي أسعار حقيقية في النسخة الحالية. كل الـ 34 قطعة سعرها `null` لحد ما تبعت قائمة الأسعار.

---

## 6) الصور واللوجو

- **الهيرو:** `public/images/hero-jeep.webp` — صورة جيب بخلفية شفافة. استبدلها بصورة عربية من تصويركم بنفس الاسم (يفضل PNG شفاف أو WebP شفاف، عرض 1200–1600 بكسل).
- **صور المشاهد الثلاثة:** `public/images/scenes/engine.webp` و`brakes.webp` و`electrics.webp` — استبدلهم بصور من المحل أو من صور عربياتكم بنفس الأسماء.
- **رسومات الأقسام:** مجلد `public/images/categories/` فيه 11 ملف SVG. تقدر تستبدل أي واحد بصورة JPG/WebP وتعدّل المسار في `data/categories.json`.
- **اللوجو:** ملف واحد فقط: `public/logo.svg` (مربع أسود، جيب رانجلر أبيض على خط طريق متعرج، و"JEEP AGENCY" و"وكالة الجيب"). مستخدم في الهيدر والفوتر وأيقونة المتصفح (favicon) وفورم التواصل. لو بعت اللوجو النهائي، استبدل الملف بنفس الاسم `public/logo.svg` (أو حدّث الامتداد في `Header.tsx` و`Footer.tsx` و`ContactSection.tsx` و`request/page.tsx` و`layout.tsx`).
- الصور الحالية مؤقتة من Wikimedia Commons برخص مفتوحة — راجع `README.md` للتفاصيل. لو استبدلتها بصور المحل، مش محتاج صفحة الحقوق القديمة، بس يفضل تسيبها أو تستبدلها بصوركم.

---

## 7) ملاحظات النسخة التجريبية

في `data/site.json` فيه علمين:

```json
"whatsappIsPlaceholder": false,
"catalogueIsDemo": true
```

- `whatsappIsPlaceholder: false` → الرقم حقيقي، فمفيش تنبيه رقم تجريبي.
- `catalogueIsDemo: true` → يظهر تنبيه فوق الكتالوج إن الأسعار وأرقام القطع والتوافق أمثلة. سيبها `true` لحد ما تستبدل الـ 34 قطعة بمخزون المحل الحقيقي.

بعد ما تحط المخزون الحقيقي والأسعار، خلي `catalogueIsDemo` = `false` واعمل Commit. التنبيه هيختفي.

---

## 8) الدومين و SEO

- بعد النشر على Vercel، من **Project Settings → Environment Variables** أضف:
  - `NEXT_PUBLIC_SITE_URL` = الدومين النهائي، مثال `https://jeep-agency.vercel.app` أو `https://jeepagency.com`.
- اعمل Redeploy. ده بيظبط روابط `sitemap.xml` و`robots.txt` والـ canonical.
- لو ربطت دومين مخصص من **Settings → Domains**، حدّث المتغير بنفس الدومين.

---

## 9) محتاج مساعدة؟

لو أي تعديل في JSON عمل مشكلة في النشر:

1. راجع الملف على [jsonlint.com](https://jsonlint.com).
2. أو ارجع لآخر نسخة شغالة من GitHub: **Commits** → اختار آخر Commit سليم → **Revert**.
3. أو ابعت للمطور رسالة الخطأ من Vercel → Deployments → آخر Deploy → Build Logs.

آخر تحديث للدليل: 31 ديسمبر 2026.
