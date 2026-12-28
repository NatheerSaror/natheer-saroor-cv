# دليل تحديث موقع السيرة الذاتية بسهولة (بدون تعقيد برمجي)

هذا الموقع **مبني بالكامل على ملفات JSON منظمة** داخل المجلد `src/data/`، بحيث تستطيع تعديل أي نص أو إضافة عمل جديد أو خبرة أو رابط منصة مباشرةً من **متصفح GitHub.com**، وبمجرد الضغط على **Commit changes** يُعاد بناء الموقع ونشره تلقائياً خلال دقيقة واحدة!

## خريطة الملفات التي ستعدّلها

| ماذا تريد أن تغيّر أو تضيف؟ | الملف |
| :--- | :--- |
| الاسم، الوصف، الإحصائيات، البريد، الهاتف، حالة التوفر، ملف PDF | `src/data/profile.json` |
| إضافة أو تعديل مشروع / دراسة حالة / صور المعرض | `src/data/projects.json` |
| إضافة خبرة عملية جديدة أو شهادة أو تعديل التعليم | `src/data/experience.json` |
| تعديل المهارات والتقنيات واللغات | `src/data/skills.json` |
| تعديل أو إضافة الخدمات والمسارات | `src/data/services.json` |
| إضافة روابط **مستقل**، **نفذلي**، **GitHub** أو أي منصة جديدة | `src/data/platforms.json` |
| الصور وأغلفة المشاريع الجديدة | `public/assets/portfolio/` |
| نسخة السيرة الذاتية PDF القابلة للتحميل | `public/Natheer-Saroor-CV.pdf` |

---

## 1. إضافة مشروع جديد (في دقيقتين)

1. ارفع صورة الغلاف (يفضل `16:10` أو `16:9` بصيغة `.jpg` أو `.webp` أقل من `500KB`) إلى المجلد `public/assets/portfolio/` (مثلاً `my-app.jpg`).
2. افتح `src/data/projects.json` على GitHub واضغط أيقونة القلم (Edit).
3. انسخ أحد المشاريع السابقة وأضف مثله مع تغيير `id` و`num` و`cover`: `"./assets/portfolio/my-app.jpg"`.
4. اضغط **Commit changes** — سيُفحص الملف تلقائياً عبر `npm run validate` ثم يُنشر!

## 2. إضافة رابط مستقل أو نفذلي أو GitHub

افتح `src/data/platforms.json` وضع الرابط الكامل داخل `"url": "https://..."` بجانب المنصة المعنية (`mostaql`، `nafezly`، `github`). سيتحول الكارت تلقائياً إلى رابط قابل للنقر.

## 3. تحديث نسخة السيرة PDF

ارفع النسخة المحدّثة إلى `public/` بنفس الاسم `Natheer-Saroor-CV.pdf` (أو غيّر المسار في `profile.json` داخل `resumePdf`).

---

## 4. الاستضافة المجانية الموصى بها

### الخيار 1: GitHub Pages (مُعَدّ مسبقاً بالكامل ✅)
- بعد رفع المستودع إلى GitHub:
  `Settings → Pages → Build and deployment → Source: GitHub Actions`
- أي `push` إلى `main` سيشغّل `.github/workflows/deploy.yml` وينشر الموقع مجاناً على:
  `https://<your-username>.github.io/<repo-name>/`

### الخيار 2: Cloudflare Pages (الأسرع عالمياً وعربياً + HTTPS تلقائي)
- اربط نفس مستودع GitHub في [pages.cloudflare.com](https://pages.cloudflare.com/)
- الإعدادات:
  - **Framework preset:** `Vite`
  - **Build command:** `npm run build`
  - **Output directory:** `dist`

### الخيار 3: Vercel (بديل ممتاز ومجاني)
- استورد نفس المستودع في [vercel.com](https://vercel.com/) — سيتعرف تلقائياً على Vite وينشره بضغطة واحدة.
