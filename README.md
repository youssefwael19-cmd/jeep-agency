# Jeep Agency — قطع غيار جيب

متجر قطع غيار جيب ثنائي اللغة (عربي أولًا / إنجليزي ثانيًا) لموديلات جيب من 2006 لحد النهارده. الموقع يشتغل على الموبايل أولًا، والطلب كله بيتم عبر واتساب بدون أي دفع أونلاين.

A bilingual (Arabic-first, English-second) Jeep spare parts store for Egypt. Mobile-first, with a scroll-driven home page, searchable catalogue, and WhatsApp enquiries. No online payment and no database.

- **Repo:** https://github.com/youssefwael19-cmd/jeep-agency
- **Live preview (temporary Vercel deployment):** https://snappy-tin-7prq4nh.tmp.now
- **Permanent hosting:** import the repo at [vercel.com/new](https://vercel.com/new) → Import Git Repository → `youssefwael19-cmd/jeep-agency` → Deploy. No environment variables are needed. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the final domain (Project → Settings → Environment Variables) and redeploy so sitemap and canonical links use it.

> The preview link above was created with Vercel's temporary deployment flow because no Vercel login token was available in the build environment. It expires shortly after handoff. Importing the repo gives a permanent `*.vercel.app` link under the store's Vercel account.

## ما الموجود في الموقع؟

- **الرئيسية:** هيرو بصورة جيب داكنة، عنوان كبير، شريط موديلات متحرك، جملة "أي قطعة. أي موديل."، اختيار الموديل، أقسام القطع، مشاهد ثابتة بتتغير مع السكرول (محرك، فرامل، إضاءة/بودي/كهرباء)، قطع مميزة، ليه جيب إيجنسي، طريقة الطلب في 3 خطوات، وقسم التواصل مع الفورم.
- **الكتالوج (`/ar/parts` و `/en/parts`):** بحث باسم القطعة أو رقمها أو اسمها بالعربي + فلترة بالقسم والموديل والسنة + فلتر سنة بيتقيد بسنين الموديل المختار. الفلاتر والبحث بيتحفظوا في الرابط.
- **صفحة كل قطعة:** صورة، رقم القطعة، السعر أو "اسأل عن السعر"، وصف، قائمة الموديلات المتوافقة، زر واتساب، وزر طلب عبر الفورم، وقطع مقترحة.
- **طلب / استفسار (`/ar/request` و `/en/request`):** فورم بسيط (الاسم، التليفون، الموديل، السنة، القطعة، رقم القطعة، ملاحظات، صورة اختيارية للقطعة أو رقم الشاسيه). الفورم بيجهّز رسالة واتساب ويفتحها.
- **ثنائي اللغة:** العربية هي الافتراضية باتجاه RTL، والإنجليزية LTR، مع زر تبديل في الهيدر.
- **SEO:** عناوين ووصف لكل صفحة، `sitemap.xml`، `robots.txt`، وبيانات منظمة `AutoPartsStore` على كل الصفحات و`Product` في صفحة القطعة.
- **صور القطع:** رسومات SVG لكل قسم (11 قسم) معمولة للموقع. تقدر تضيف صور حقيقية لأي قطعة من ملف `data/parts.json`.

## التقنيات

- Next.js 16 (App Router) + React 19 + TypeScript
- CSS مخصص (بدون مكتبات UI) + خطوط Archivo و IBM Plex Sans Arabic عبر `next/font`
- بيانات ثابتة في ملفات JSON — بدون قاعدة بيانات
- النشر على Vercel (مجاني)

## تشغيل الموقع محليًا

```bash
npm install
npm run dev        # http://localhost:3000 → يحوّل إلى /ar
npm run build      # بناء الإنتاج
npm run start      # تشغيل نسخة الإنتاج
npm run typecheck  # فحص TypeScript
```

## هيكل المشروع

```text
data/
  site.json          رقم الواتساب، العنوان، المواعيد، SEO، ملاحظات النسخة التجريبية
  models.json        الموديلات وسنينها
  categories.json    أقسام القطع
  parts.json         كل القطع
public/images/       صورة الهيرو، صور المشاهد، ورسومات الأقسام SVG
src/app/[locale]/    صفحات ar و en (الرئيسية، الكتالوج، القطعة، الطلب، الحقوق)
src/components/      الهيدر، الهيرو، المشاهد الثابتة، الكتالوج، الفورم، الفوتر...
src/lib/             قراءة البيانات، البحث والفلترة، روابط واتساب، النصوص
ADMIN-GUIDE.md       دليل عربي خطوة بخطوة لإضافة قطعة وتعديل رقم الواتساب
```

## ماذا تستبدل قبل الإطلاق؟

كل المحتوى القابل للتعديل في مجلد `data/`. التفاصيل الكاملة في [ADMIN-GUIDE.md](ADMIN-GUIDE.md).

| ماذا | أين | ملاحظات |
| --- | --- | --- |
| رقم واتساب | `data/site.json` → `whatsapp` | حاليًا `201000000000` (رقم تجريبي). اكتبه بصيغة دولية بدون `+` أو مسافات، مثال: `201012345678`. |
| رقم العرض | `data/site.json` → `phoneDisplay` | حاليًا `+20 100 000 0000`. |
| إخفاء تنبيه الرقم التجريبي | `data/site.json` → `whatsappIsPlaceholder: false` | بيختفي بعد ما تحط الرقم الحقيقي. |
| المخزون والقطع | `data/parts.json` | 34 قطعة تجريبية. أرقام القطع (`JA-...`) والتوافق أمثلة. املاها من مخزون المحل الحقيقي. |
| إخفاء تنبيه الكتالوج التجريبي | `data/site.json` → `catalogueIsDemo: false` | بعد استبدال القطع التجريبية. |
| الأسعار | `data/parts.json` → `price` | `null` = "اسأل عن السعر". رقم = السعر بالجنيه المصري. |
| العنوان والمواعيد | `data/site.json` → `address` و `hours` | حاليًا "مصر — العنوان التفصيلي يُضاف قريبًا" و"راسلنا على واتساب لمعرفة مواعيد العمل". |
| لينك الخريطة | `data/site.json` → `mapUrl` | لو موجود يظهر لينك تحت العنوان في قسم التواصل. |
| الصور | `public/images/` | استبدل `hero-jeep.webp` وصور المشاهد بصور عربية المحل وقطعه. |
| اللوجو | `src/components/Header.tsx` و `Footer.tsx` | اللوجو الحالي علامة شبكة مرسومة بالـ CSS + كلمة Jeep Agency. |

### ملاحظات مهمة عن البيانات

- **الأسعار:** لم نخترع أي أسعار. كل القطع التجريبية سعرها `null` وتظهر "اسأل عن السعر".
- **العنوان والمواعيد:** غير معروفة، لذلك تظهر كبيانات تحتاج استكمال.
- **رقم واتساب:** `201000000000` رقم تجريبي بصيغة دولية، والموقع يوضح ذلك في الفوتر وقسم التواصل.
- **القطع:** 34 قطعة تجريبية بأرقام داخلية `JA-XXX-000`. مفيش ادعاء إنها مخزون حقيقي أو أرقام OEM رسمية.
- **الصور:** صور الهيرو والمشاهد من Wikimedia Commons برخص مفتوحة (التفاصيل تحت). الأفضل استبدالها بصور حقيقية من المحل.

## فورم الواتساب والصورة

- عند الإرسال، الفورم بيجهّز رسالة فيها الاسم، التليفون، الموديل، السنة، القطعة، رقم القطعة، الملاحظات — ويفتح `wa.me` بالرسالة.
- الصورة **لا تُرفع لأي سيرفر**؛ بتفضل على جهاز العميل.
- على الموبايل، لو المتصفح بيدعم مشاركة الملفات، بيستخدم المشاركة الأصلية عشان تبعت الصورة والرسالة مع بعض.
- على الأجهزة اللي مش بتدعم مشاركة الملفات، بتفتح رسالة واتساب، والعميل بيرفق الصورة بنفسه في الشات. ده مكتوب بوضوح في الفورم وفي شاشة النجاح.
- مفيش دفع أونلاين ومفيش استقبال بيانات على سيرفر.

## النشر على Vercel

1. افتح [vercel.com/new](https://vercel.com/new) بحساب Youssef (`youssefwael19-cmd`).
2. اختر **Import Git Repository** ثم `jeep-agency`.
3. Framework: Next.js (تلقائي). Build Command: `next build`. Output: تلقائي. No env vars مطلوبة للبدء.
4. اضغط **Deploy**.
5. بعد النشر، أضف متغير `NEXT_PUBLIC_SITE_URL` بالقيمة النهائية، مثال `https://jeep-agency.vercel.app` أو الدومين المخصص، ثم أعد النشر. ده بيظبط `sitemap.xml` و`robots.txt` والروابط الأساسية.

أي تعديل على `main` في GitHub بينشر تلقائيًا على Vercel بعد الربط.

## الصور والتراخيص

الصور معدّلة (خلفية شفافة، قص، تغيير حجم، ضغط WebP). مصدرها Wikimedia Commons:

- **Hero:** [2018 Jeep Wrangler Unlimited au SIAM 2018](https://commons.wikimedia.org/wiki/File:2018_Jeep_Wrangler_Unlimited_au_SIAM_2018.jpg) — Bull-Doser — Public Domain.
- **مشهد المحرك:** [Jeep Wrangler Rubicon Genf 2018](https://commons.wikimedia.org/wiki/File:Jeep_Wrangler_Rubicon_Genf_2018.jpg) — Alexander Migl — CC BY-SA 4.0.
- **مشهد الفرامل:** [Jeep Wrangler Rubicon (29725733698)](https://commons.wikimedia.org/wiki/File:Jeep_Wrangler_Rubicon_(29725733698).jpg) — Thomas Vogt — CC BY-SA 2.0.
- **مشهد الكهرباء:** [Moscow, Jeep Wrangler unlimited black, Sept 2025 01](https://commons.wikimedia.org/wiki/File:Moscow,_Jeep_Wrangler_unlimited_black,_Sept_2025_01.jpg) — Retired electrician — CC0.

التراخيص: CC BY-SA 4.0 و CC BY-SA 2.0 و CC0. صفحة الحقوق داخل الموقع: `/ar/credits` و `/en/credits`. رسومات الأقسام معمولة خصيصًا للمشروع.

## ملكية العلامات التجارية

Jeep وWrangler وأسماء الموديلات الأخرى علامات تجارية لمالكيها. Jeep Agency محل مستقل لبيع قطع الغيار وغير تابع لشركة Stellantis. اللوجو المستخدم في الموقع علامة بسيطة (شبكة من 7 أعمدة) وليست شعار Jeep الرسمي.
