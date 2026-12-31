# وكالة الجيب | Jeep Agency

متجر قطع غيار جيب ثنائي اللغة (عربي أولًا / إنجليزي ثانيًا) لموديلات جيب من 2006 لحد النهارده، مع تشكيلة جزئية من قطع دودج ورام. الموقع يشتغل على الموبايل أولًا، والطلب عبر واتساب أو فورم الاستفسار، والدفع عبر إنستاباي أو المحافظ الإلكترونية — بدون دفع بالكارت.

A bilingual (Arabic-first, English-second) auto spare parts store for **Jeep Agency / وكالة الجيب** in 6th of October City, Egypt. Jeep parts from 2006 to today, plus a partial range of Dodge and RAM parts.

- **Repo:** https://github.com/youssefwael19-cmd/jeep-agency
- **Live preview (temporary Vercel deployment):** https://fast-pulsar-0x0p60w.tmp.now
- **Permanent hosting (shortest path):** open [vercel.com/new](https://vercel.com/new) → Import Git Repository → `youssefwael19-cmd/jeep-agency` → Deploy. No environment variables are needed to start. Then set `NEXT_PUBLIC_SITE_URL` to the final domain (Project → Settings → Environment Variables) and redeploy so sitemap, robots and canonical links use it.

> The preview link was created with Vercel's temporary deployment flow because no Vercel token for Youssef's account was available here. It expires about 60 minutes after it was created. Importing the repo at vercel.com/new gives a permanent live site under the shop's own Vercel account.

## Shop facts in the site

| | |
| --- | --- |
| الاسم | وكالة الجيب — Jeep Agency |
| التاجلاين | لأستيراد وتجارة قطع غيار السيارات |
| المالك | محمد وائل عبد المقصود — Mohamed Wael Abdel Maqsoud |
| واتساب وتليفون | `201000487600` — يظهر `+20 100 048 7600` |
| العنوان | ٦ أكتوبر - ميدان فودافون - مول شبانة - المحور المركزي — 6th of October City, Giza, Egypt. Postal 3225008 |
| الخريطة | https://maps.app.goo.gl/skAC1TU86c6Ttm1r9 |
| المواعيد | يوميًا 10:00 صباحًا – 9:00 مساءً (توقيت القاهرة) — الجمعة مغلق |
| التوصيل | توصيل لكل محافظات مصر — الشحن للخارج يُرتب على واتساب |
| الدفع | إنستاباي والمحافظ الإلكترونية مثل فودافون كاش — لا يوجد دفع بالكارت |
| الموديلات | جيب من 2006 حتى اليوم + دودج ورام (تشكيلة جزئية) |

كل هذه البيانات موجودة في `data/site.json` و`data/models.json` وقابلة للتعديل. التفاصيل في [ADMIN-GUIDE.md](ADMIN-GUIDE.md).

## ما الموجود في الموقع؟

- **الرئيسية:** هيرو بصورة جيب داكنة، شريط موديلات متحرك، جملة "أي قطعة. أي موديل."، اختيار الموديل (11 موديل مع ملاحظة التشكيلة الجزئية لدودج ورام)، أقسام القطع، مشاهد ثابتة مع السكرول، قطع مميزة، ليه وكالة الجيب، طريقة الطلب في 3 خطوات، وقسم التواصل مع الخريطة والفورم.
- **الكتالوج (`/ar/parts` و `/en/parts`):** بحث بالاسم أو الرقم أو الكلمات العربية + فلترة بالقسم والموديل والسنة. كل القطع الحالية تجريبية (34 قطعة) والأسعار وأرقام القطع أمثلة، لذلك يظهر تنبيه الكتالوج التجريبي (`catalogueIsDemo: true`).
- **صفحة القطعة:** صورة القسم، رقم القطعة، "اسأل عن السعر" (كل الأسعار `null` حاليًا)، التوافق، زر واتساب وزر الفورم.
- **الطلب (`/ar/request` و `/en/request`):** فورم يجهّز رسالة واتساب (الاسم، التليفون، الموديل، السنة، القطعة، الملاحظات، صورة اختيارية). الصورة لا تُرفع لأي سيرفر.
- **قسم التواصل:** رقم واتساب الحقيقي، اسم المالك، العنوان، زر "افتح الموقع على الخريطة"، خريطة Google مدمجة، المواعيد مع حالة "مفتوح الآن / مغلق الآن" بتوقيت القاهرة (الجمعة مغلق)، والتوصيل والدفع.
- **ثنائي اللغة:** العربية RTL افتراضي والإنجليزية LTR مع زر تبديل.
- **SEO:** عنوان ووصف عربي وإنجليزي، `sitemap.xml`، `robots.txt`، وبيانات `AutoPartsStore` منظمة تشمل العنوان الكامل والهاتف والمواعيد (الجمعة مغلق) وطرق الدفع والخريطة.
- **اللوجو:** ملف واحد `public/logo.svg` (مربع أسود، جيب رانجلر أبيض على خط طريق متعرج، و"JEEP AGENCY" و"وكالة الجيب") ويُستخدم في الهيدر والفوتر والأيقونة المفضلة (favicon) وفورم التواصل. لتغييره: استبدل الملف نفسه.

## التقنيات والتشغيل

- Next.js 16 (App Router) + React 19 + TypeScript
- CSS مخصص (بدون مكتبات UI) + خطوط Archivo و IBM Plex Sans Arabic عبر `next/font`
- بيانات ثابتة في ملفات JSON — بدون قاعدة بيانات

```bash
npm ci
npm run dev        # http://localhost:3000 → يحوّل إلى /ar
npm run build      # بناء الإنتاج
npm run start      # تشغيل نسخة الإنتاج
npm run typecheck  # فحص TypeScript
```

## هيكل المشروع

```text
data/
  site.json          الهوية، المالك، واتساب، العنوان، الخريطة، المواعيد، الدفع، التوصيل، SEO
  models.json        الموديلات (جيب + دودج ورام مع partial: true)
  categories.json    أقسام القطع (11 قسم)
  parts.json         القطع (34 قطعة تجريبية، كل الأسعار null)
public/logo.svg      لوجو المحل الوحيد (هيدر + فوتر + favicon)
public/images/       صورة الهيرو، صور المشاهد، رسومات الأقسام SVG
src/app/[locale]/    صفحات ar و en (الرئيسية، الكتالوج، القطعة، الطلب، الحقوق)
src/components/      الهيدر، الهيرو، المشاهد الثابتة، الكتالوج، OpenNow، الفورم، الفوتر...
src/lib/             قراءة البيانات، البحث والفلترة، روابط واتساب، النصوص
ADMIN-GUIDE.md       دليل عربي خطوة بخطوة لإضافة قطعة وتعديل البيانات
```

## البيانات التجريبية مقابل البيانات الحقيقية

- **حقيقي:** الاسم، التاجلاين، المالك، رقم واتساب/التليفون، العنوان، الخريطة، المواعيد، التوصيل، الدفع، الموديلات.
- **تجريبي:** الكتالوج فقط (`catalogueIsDemo: true`): 34 قطعة بأرقام `JA-XXX-000` وتوافق وأسعار `null` ("اسأل عن السعر"). استبدلها بمخزون المحل الحقيقي ثم اجعل `catalogueIsDemo: false`.
- **مؤقت:** صور الهيرو والمشاهد من Wikimedia Commons برخص مفتوحة. الأفضل استبدالها بصور المحل (انظر تحت).

## الصور والتراخيص

الصور معدّلة (خلفية شفافة، قص، تغيير حجم، ضغط WebP). المصدر Wikimedia Commons:

- **Hero:** [2018 Jeep Wrangler Unlimited au SIAM 2018](https://commons.wikimedia.org/wiki/File:2018_Jeep_Wrangler_Unlimited_au_SIAM_2018.jpg) — Bull-Doser — Public Domain.
- **مشهد المحرك:** [Jeep Wrangler Rubicon Genf 2018](https://commons.wikimedia.org/wiki/File:Jeep_Wrangler_Rubicon_Genf_2018.jpg) — Alexander Migl — CC BY-SA 4.0.
- **مشهد الفرامل:** [Jeep Wrangler Rubicon (29725733698)](https://commons.wikimedia.org/wiki/File:Jeep_Wrangler_Rubicon_(29725733698).jpg) — Thomas Vogt — CC BY-SA 2.0.
- **مشهد الكهرباء:** [Moscow, Jeep Wrangler unlimited black, Sept 2025 01](https://commons.wikimedia.org/wiki/File:Moscow,_Jeep_Wrangler_unlimited_black,_Sept_2025_01.jpg) — Retired electrician — CC0.

صفحة الحقوق داخل الموقع: `/ar/credits` و `/en/credits`. رسومات الأقسام واللوجو معمولة خصيصًا للمشروع.

## النشر الدائم على Vercel

1. افتح [vercel.com/new](https://vercel.com/new) بحساب Youssef (`youssefwael19-cmd`).
2. اختر **Import Git Repository** ثم `jeep-agency`.
3. Framework: Next.js (تلقائي). Build Command: `next build`. No env vars needed to start.
4. اضغط **Deploy**.
5. بعد النشر، أضف `NEXT_PUBLIC_SITE_URL` بالقيمة النهائية (مثل `https://jeep-agency.vercel.app` أو الدومين المخصص) ثم أعد النشر.

أي Commit على فرع `main` بينشر تلقائيًا بعد الربط.

## العلامات التجارية

Jeep وWrangler وأسماء الموديلات الأخرى علامات تجارية لمالكيها. Jeep Agency / وكالة الجيب محل مستقل لبيع قطع الغيار وغير تابع لشركة Stellantis.
