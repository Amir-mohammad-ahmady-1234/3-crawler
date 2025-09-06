# 📰 News Crawler - جستجوگر اخبار حرفه‌ای

یک پروژه فول‌استک کامل برای جستجو و کشف اخبار از منابع معتبر فارسی و بین‌المللی با استفاده از Next.js 15، React، TypeScript و Tailwind CSS.

## ✨ ویژگی‌ها

### 🔍 جستجوی هوشمند

- جستجو در بیش از 100 منبع خبری معتبر
- پشتیبانی از منابع فارسی و انگلیسی
- الگوریتم حذف اخبار تکراری
- جستجوی انعطاف‌پذیر (تمام اخبار مرتبط، نه فقط تطبیق دقیق)
- محدودیت قابل تنظیم تعداد نتایج (5-50 خبر)
- جستجوی فوری در نتایج
- پیشنهادات جستجو با navigation کیبورد
- جستجوی هوشمند با auto-suggestions

### 🎨 رابط کاربری حرفه‌ای

- طراحی ریسپانسیو برای موبایل و دسکتاپ
- هدر و فوتر حرفه‌ای با navigation
- کارت‌های زیبا با انیمیشن‌های نرم
- لودینگ لیزری تصاویر
- فیلتر پیشرفته بر اساس منبع، زبان و جستجو
- جستجوی پیشنهادی و autocomplete
- آمار و نمودارهای تعاملی
- دکمه Load More برای بارگذاری تدریجی
- پشتیبانی کامل از RTL
- پشتیبانی از دو زبان (فارسی/انگلیسی)
- تم تاریک/روشن با ذخیره تنظیمات کاربر
- انیمیشن‌های پیشرفته و hover effects
- UI/UX مدرن و حرفه‌ای

### 🛠️ تکنولوژی‌های استفاده شده

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Web Scraping**: Axios, Cheerio
- **State Management**: React Hooks

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

- Node.js 18+
- npm یا yarn

### مراحل نصب

1. **کلون کردن پروژه**

```bash
git clone <repository-url>
cd news-crawler
```

2. **نصب وابستگی‌ها**

```bash
npm install
# یا
yarn install
```

3. **اجرای پروژه در حالت توسعه**

```bash
npm run dev
# یا
yarn dev
```

4. **باز کردن مرورگر**

```
http://localhost:3000
```

## 📁 ساختار پروژه

```
news-crawler/
├── app/                    # Next.js App Router
│   ├── api/crawler/       # API Routes
│   ├── globals.css        # استایل‌های全局
│   ├── layout.tsx         # Layout اصلی
│   └── page.tsx           # صفحه اصلی
├── components/            # کامپوننت‌های React
│   ├── NewsCard.tsx       # کارت خبر
│   ├── NewsGrid.tsx       # شبکه اخبار
│   ├── SearchForm.tsx     # فرم جستجو
│   ├── FilterButtons.tsx  # دکمه‌های فیلتر
│   ├── LoadingSpinner.tsx # انیمیشن لودینگ
│   └── ErrorMessage.tsx   # پیام خطا
├── services/              # سرویس‌ها
│   ├── newsCrawler.ts     # سرویس کرالر
│   └── newsSources.ts     # منابع خبری
├── types/                 # تایپ‌های TypeScript
│   └── index.ts
├── utils/                 # توابع کمکی
│   └── index.ts
└── README.md
```

## 🔧 تنظیمات

### منابع خبری

منابع خبری در فایل `services/newsSources.ts` قابل تنظیم هستند:

```typescript
export const newsSources: NewsSource[] = [
  {
    name: "BBC News",
    url: "https://www.bbc.com/news",
    titleSelector: ".gs-c-promo-heading__title",
    // ... سایر تنظیمات
  },
];
```

### محدودیت‌های جستجو

- حداکثر 50 خبر در هر جستجو
- تایم‌اوت 10 ثانیه برای هر منبع
- حذف خودکار اخبار تکراری

## 🎯 نحوه استفاده

1. **جستجو**: موضوع مورد نظر را در کادر جستجو وارد کنید
2. **انتخاب تعداد**: تعداد اخبار مورد نظر را انتخاب کنید
3. **فیلتر**: اخبار را بر اساس منبع یا زبان فیلتر کنید
4. **مطالعه**: روی هر خبر کلیک کنید تا به منبع اصلی بروید

## 🌐 منابع پشتیبانی شده

### منابع فارسی

- خبرآنلاین، مهر، تسنیم، ورزش سه
- خبرورزشی، آخرین خبر، فوتبالی
- شهرخبر، ایسنا، فارس، ایرنا
- یورونیوز، DW فارسی، رادیو فردا
- بی‌بی‌سی فارسی، VOA فارسی

### منابع انگلیسی

- BBC News, CNN, Reuters, ESPN
- Goal.com, Sky Sports, TechCrunch
- The Verge, The Guardian, The Independent
- Daily Mail, The Telegraph, The Times
- Financial Times, Bloomberg, Wall Street Journal
- Forbes, Business Insider, Wired
- Ars Technica, Engadget, Mashable, Gizmodo

## 🛡️ امنیت و حریم خصوصی

- عدم ذخیره‌سازی اطلاعات کاربران
- عدم ردیابی یا کوکی‌های شخصی
- استفاده از User-Agent استاندارد
- احترام به robots.txt منابع

## 🚀 استقرار (Deployment)

### Vercel (توصیه شده)

```bash
npm run build
vercel --prod
```

### سایر پلتفرم‌ها

```bash
npm run build
npm start
```

## 🤝 مشارکت

برای مشارکت در پروژه:

1. Fork کنید
2. شاخه جدید ایجاد کنید (`git checkout -b feature/amazing-feature`)
3. تغییرات را commit کنید (`git commit -m 'Add amazing feature'`)
4. Push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## 📝 مجوز

این پروژه تحت مجوز MIT منتشر شده است.

## 📞 پشتیبانی

برای گزارش باگ یا پیشنهاد ویژگی جدید، لطفاً issue ایجاد کنید.

---

**ساخته شده با ❤️ و Next.js**
