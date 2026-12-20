/* =====================================================
   ✏️ همه‌ی تنظیمات سایت فقط توی همین فایله.
   فقط متن‌های داخل "" رو عوض کن و Ctrl+S بزن.
   ===================================================== */
const CONFIG = {
  // اسم‌ها
  name1: "سبحان",
  name2: "دیانا",

  // تاریخ و ساعت شروع (به میلادی!  فرمت: سال-ماه-روزTساعت:دقیقه:ثانیه)
  // ۸ خرداد ۱۴۰۴ = ۲۹ می ۲۰۲۵
  // اگه ساعت دقیق آشنایی رو می‌دونی، به‌جای 00:00:00 بنویس. مثلا "2025-05-29T17:30:00"
  startDate: "2025-05-29T00:00:00",

  // روزی که با هم آشنا شدید
  firstMeetDay: "۸ خرداد ۱۴۰۴",
  firstMeetStory: "روزی که همدیگه رو دیدیم و همه‌چیز شروع شد.",
  firstMeetPhoto: "images/first-meet.jpg",

  // اولین دیت
  firstPlace: "۱۱ خرداد ۱۴۰۴",
  firstPlaceStory: "اولین دیت ما؛ اولین باری که با هم بیرون رفتیم.",
  firstPlacePhoto: "images/first-place.jpg",

  // ===== آلبوم من =====
  // ۲۳ عکس و ۲ فیلم = ۲۵ صفحه. هر خط یه صفحه‌ست و ترتیب خط‌ها همون ترتیب صفحه‌هاست.
  album: [
    { type: "photo", src: "images/photo1.jpg", caption: "دوست دارم" },
    { type: "photo", src: "images/photo2.jpg", caption: "از لحظه‌ای که دیدمت" },
    { type: "photo", src: "images/photo3.jpg", caption: "از اولین باری که باهات حرف زدم" },
    { type: "photo", src: "images/photo4.jpg", caption: "از وقتی خنده‌هات برام قشنگ شد" },
    { type: "photo", src: "images/photo5.jpg", caption: "از وقتی منتظر پیام‌هات موندم" },
    { type: "photo", src: "images/photo6.jpg", caption: "از وقتی صدات برام آرامش شد" },
    { type: "photo", src: "images/photo7.jpg", caption: "از وقتی لبخندت روزمو ساخت" },
    { type: "photo", src: "images/photo8.jpg", caption: "از وقتی دلم برات تنگ شد" },
    { type: "video", src: "video/video1.mp4", caption: "از وقتی فهمیدم بی‌تو چیزی کمه" },
    { type: "photo", src: "images/photo9.jpg", caption: "از وقتی به بودنت عادت کردم" },
    { type: "photo", src: "images/photo10.jpg", caption: "از وقتی حرف زدنت برام شیرین شد" },
    { type: "video", src: "video/video3.mp4", caption: "از وقتی نگران حال و احوالت شدم" },
    { type: "video", src: "video/video4.mp4", caption: "از وقتی خوشحالیت خوشحالم کرد" },
    { type: "video", src: "video/video5.mp4", caption: "از وقتی ناراحتیت ناراحتم کرد" },
    { type: "video", src: "video/video6.mp4", caption: "از وقتی دلم خواست بیشتر بشناسمت" },
    { type: "photo", src: "images/photo15.jpg", caption: "از وقتی کنار تو زمان زود گذشت" },
    { type: "photo", src: "images/photo16.jpg", caption: "از وقتی خاطره‌هات برام عزیز شدن" },
    { type: "photo", src: "images/photo17.jpg", caption: "از وقتی اسمت لبخند رو لبم آورد" },
    { type: "video", src: "video/video2.mp4", caption: "از وقتی دلم فقط تو رو خواست" },
    { type: "photo", src: "images/photo18.jpg", caption: "از وقتی نبودنت رو حس کردم" },
    { type: "photo", src: "images/photo19.jpg", caption: "از وقتی فهمیدم با بقیه فرق داری" },
    { type: "photo", src: "images/photo20.jpg", caption: "از وقتی بودنت قشنگ‌ترین اتفاق روزامه" },
    { type: "photo", src: "images/photo21.jpg", caption: "از وقتی آینده رو با حضورت تصور کردم" }, 
        { type: "photo", src: "images/photo25.jpg", caption: " از وقتی تو شدی دلیل لبخندام" },
    { type: "photo", src: "images/photo22.jpg", caption: "از وقتی فهمیدم دلم بهت وا بسته شده" },
        { type: "photo", src: "images/photo23.jpg", caption: "از وقتی دلم عاشقت شد" },
    { type: "photo", src: "images/photo24.jpg", caption: "و از وقتی فهمیدم دوست داشتنت برام یه حس معمولی نیست ❤️" }
  ],

  // عکس‌های استیچ که توی پس‌زمینه شناورن (توی پوشه‌ی stitch هستن).
  // اگه عکسی رو نمی‌خوای، اسمش رو از این لیست پاک کن.
  stickers: [
    "stitch/stitch1.png",
    "stitch/stitch2.png",
    "stitch/stitch3.png",
    "stitch/stitch4.png",
    "stitch/stitch5.png",
    "stitch/stitch6.png",
    "stitch/stitch7.png",
    "stitch/stitch8.png",
    "stitch/stitch9.png",
    "stitch/stitch10.png",
    "stitch/stitch11.png"
  ]
};
