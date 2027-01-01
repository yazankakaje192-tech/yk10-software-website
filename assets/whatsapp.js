// رسائل واتساب الجاهزة لكل خدمة. عدّل هون، وبعدها شغّل: node tools/seo.mjs
// بيستخدمها: أزرار البطاقات، زر الواتساب العائم، نموذج التواصل، وصفحات الخدمات
window.YK_MSG = {
  ar: {
    general: 'مرحبا YK10 👋 عم أتصفح موقعكم وعندي استفسار بخصوص تنظيم شغلي أونلاين، فينا نحكي شوي؟',
    assistant: 'مرحبا YK10 👋 مهتم بخدمة مساعد واتساب الذكي ($35 تأسيس + $10 بالشهر).\n- طبيعة شغلي: \n- حابب أعرف كيف فينا نبلّش الربط والتجربة.',
    khanak: 'مرحبا YK10 👋 حابب جرّب منصة خانك (التجربة المجانية 7 أيام) لافتح متجري أونلاين.\n- اسم مشروعي: \n- شو ببيع: \nكيف فيني استلم حسابي وبلّش؟',
    store: 'مرحبا YK10 👋 بدي أطلب متجر إلكتروني خاص (بعرض الـ $120).\n- مجال شغلي: \n- عدد المنتجات التقريبي: \n- عندي دومين ولا بتحجزولي ياه؟ (إي / لا)',
    storeplus: 'مرحبا YK10 👋 مهتم بباقة المتجر المتكامل مع لوحة إدارة الطلبات والعملاء ($250).\n- طبيعة مشروعي: \n- حابب أعرف تفاصيل لوحة التحكم ومدة التسليم.',
    landing: 'مرحبا YK10 👋 بدي صمّم صفحة تعريفية لشغلي ($90).\n- مجال شغلي أو تخصصي: \n- المحتوى والصور جاهزين عندي: (إي / لسا)',
    telegram: 'مرحبا YK10 👋 بدي أعمل بوت تلغرام على قياس شغلي.\n- الفكرة باختصار: (طلبات / حجوزات / تنبيهات / ...)',
    desktop: 'مرحبا YK10 👋 عندي شغل خاص وبدي برنامج كمبيوتر (أوفلاين) أو نظام ويب ينظّمه.\n- طبيعة الشغل والمشكلة: \n- بيشتغل على كم جهاز: ',
    logo: 'مرحبا YK10 👋 مهتم بخدمات التصميم عندكم:\n- الخدمة المطلوبة: شعار وهوية\n- تفاصيل سريعة عن طلبي: ',
    invitation: 'مرحبا YK10 👋 مهتم بخدمات التصميم عندكم:\n- الخدمة المطلوبة: دعوات إلكترونية\n- تفاصيل سريعة عن طلبي: ',
    video: 'مرحبا YK10 👋 مهتم بخدمات التصميم عندكم:\n- الخدمة المطلوبة: فيديو إعلاني AI\n- تفاصيل سريعة عن طلبي: ',
    domain: 'مرحبا YK10 👋 بدي أحجز دومين لشغلي.\n- الاسم يلي بدي ياه: \n- النوع: (.sy / .com / غيره)',
    lost: 'مرحبا YK10 👋 ضيّعت الطريق بموقعكم وعندي استفسار، فينا نحكي شوي؟',
  },
  en: {
    general: "Hi YK10 👋 I'm on your website and have a question about organising my business online. Can we talk?",
    assistant: "Hi YK10 👋 I'm interested in the smart WhatsApp assistant ($35 setup + $10 a month).\n- My business: \n- I'd like to know how we start linking and testing it.",
    khanak: "Hi YK10 👋 I'd like to try Khanak (the free 7-day trial) to open my store online.\n- My project's name: \n- What I sell: \nHow do I get my account and start?",
    store: 'Hi YK10 👋 I want to order a custom online store (the $120 offer).\n- My field: \n- Number of products, roughly: \n- Do I have a domain, or will you book one? (yes / no)',
    storeplus: "Hi YK10 👋 I'm interested in the full store with the order and customer dashboard ($250).\n- My project: \n- I'd like details about the dashboard and the delivery time.",
    landing: 'Hi YK10 👋 I want a landing page for my work ($90).\n- My field: \n- My content and photos are ready: (yes / not yet)',
    telegram: 'Hi YK10 👋 I want a Telegram bot built around my work.\n- The idea in short: (orders / bookings / alerts / ...)',
    desktop: 'Hi YK10 👋 I need desktop software (offline) or a web system to organise my work.\n- My work and the problem: \n- Number of devices: ',
    logo: "Hi YK10 👋 I'm interested in your design services:\n- Service: logo and identity\n- A few details: ",
    invitation: "Hi YK10 👋 I'm interested in your design services:\n- Service: digital invitations\n- A few details: ",
    video: "Hi YK10 👋 I'm interested in your design services:\n- Service: AI video ad\n- A few details: ",
    domain: 'Hi YK10 👋 I want to book a domain.\n- The name I want: \n- Type: (.sy / .com / other)',
    lost: "Hi YK10 👋 I got lost on your website and have a question. Can we talk?",
  },
};
// رسالة النموذج: رسالة الخدمة نفسها + بيانات الزبون. إذا كتب تفاصيل، منشيل الأسئلة الفاضية
window.YK_MSG.form = (lang, key, { name, phone, details, service }) => {
  const t = lang === 'en' ? ['Name', 'Number', 'Details', 'Service'] : ['الاسم', 'الرقم', 'التفاصيل', 'الخدمة'];
  const own = window.YK_MSG[lang][key];
  const lines = (own || window.YK_MSG[lang].general).split('\n').filter(l => !details || !/^- .*(:\s*$|\(.*\)$)/.test(l));
  return [...lines, '', ...(own ? [] : [`${t[3]}: ${service}`]), `${t[0]}: ${name}`, `${t[1]}: ${phone}`, ...(details ? [`${t[2]}: ${details}`] : [])].join('\n');
};
