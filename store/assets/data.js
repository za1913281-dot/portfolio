/* Abu Kayan Store · demo catalogue.
   NOTE: this is a demo storefront. Products are Abu Kayan's real service lines;
   the prices are demo values shown for layout only. */
const CATS = [
  {id:'all',    label:'الكل'},
  {id:'sites',  label:'مواقع'},
  {id:'apps',   label:'تطبيقات'},
  {id:'design', label:'تصميم'},
  {id:'media',  label:'محتوى ومونتاج'},
  {id:'bundle', label:'باقات'}
];

const ICONS = {
  layout:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 9v11"/></svg>',
  pages:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>',
  store:'<svg viewBox="0 0 24 24"><path d="M4 8h16l-1.2 12H5.2L4 8Z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>',
  orders:'<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M9.5 6.5h5M9 11h6M9 14.5h6M9 18h3.5"/></svg>',
  android:'<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10.5 18.5h3"/><path d="M9 6.5 10 5M15 6.5 14 5"/></svg>',
  palette:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.3-1.4-1.6-1.4-2.7 0-.9.7-1.5 1.7-1.5H16a5 5 0 0 0 5-5C21 6.3 17 3 12 3Z"/><circle cx="8.2" cy="10" r="1"/><circle cx="12" cy="7.6" r="1"/><circle cx="15.8" cy="10" r="1"/></svg>',
  film:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M7 5v14M17 5v14M2.5 9.5H7M2.5 14.5H7M17 9.5h4.5M17 14.5h4.5"/></svg>',
  pen:'<svg viewBox="0 0 24 24"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
  megaphone:'<svg viewBox="0 0 24 24"><path d="M4 10v4a1.5 1.5 0 0 0 1.5 1.5H7l7 4V4.5l-7 4H5.5A1.5 1.5 0 0 0 4 10Z"/><path d="M17.5 9a4 4 0 0 1 0 6"/></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M2.5 7.5h11v9h-11zM13.5 11h4l3 3v2.5h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>'
};

const PRODUCTS = [
  {
    id:'site-one', name:'موقع تعريفي · صفحة واحدة', cat:'sites', catLabel:'مواقع',
    price:2500, icon:'layout', c1:'#7dd3fc', c2:'#1e3a8a',
    desc:'صفحة واحدة تعريفية بالبزنس: شغلك وصورك وطرق التواصل في مكان واحد.',
    bullets:['تصميم مخصص على مقاس البزنس','يشتغل مضبوط على الموبايل','زر واتساب واتصال مباشر','تسليم على لينك جاهز يفتحه أي حد']
  },
  {
    id:'site-multi', name:'موقع متعدد الصفحات', cat:'sites', catLabel:'مواقع',
    price:5500, icon:'pages', c1:'#93c5fd', c2:'#312e81',
    desc:'موقع كامل بأقسام: رئيسية، خدمات، أعمال، من نحن، وتواصل.',
    bullets:['أقسام مرتبة وواضحة','صور وأعمال بشكل احترافي','صفحة تواصل فيها كل الأرقام','تحسين ظهور الموقع في جوجل']
  },
  {
    id:'store-full', name:'متجر إلكتروني كامل', cat:'sites', catLabel:'مواقع',
    price:9500, icon:'store', c1:'#f0abfc', c2:'#4c1d95',
    desc:'متجر بمنتجات وتصنيفات وبحث، سلة، وإتمام طلب، مع لوحة إدارة.',
    bullets:['منتجات بتصنيفات وصور','بحث وفلترة سريعة','سلة وإتمام طلب','لوحة إدارة للمنتجات والطلبات']
  },
  {
    id:'orders-system', name:'نظام طلبات لمطعم', cat:'apps', catLabel:'تطبيقات',
    price:12000, icon:'orders', c1:'#fca5a5', c2:'#7f1d1d',
    desc:'نظام كامل بثلاث تطبيقات: العميل، الإدارة، والمندوب.',
    bullets:['تطبيق عميل + لوحة إدارة + تطبيق مندوب','منيو بصور وأسعار وأقسام','تتبع الطلب برقم','توزيع الطلبات على المناديب']
  },
  {
    id:'android-app', name:'تطبيق أندرويد · APK', cat:'apps', catLabel:'تطبيقات',
    price:7500, icon:'android', c1:'#86efac', c2:'#14532d',
    desc:'تطبيق أندرويد يتنزل من لينك مباشر، من غير متجر.',
    bullets:['ملف APK جاهز للتثبيت','تحديث من غير ما تعيد التنزيل','واجهة عربية بالكامل','يشتغل على أجهزة الأندرويد العادية']
  },
  {
    id:'brand-identity', name:'هوية بصرية كاملة', cat:'design', catLabel:'تصميم',
    price:3000, icon:'palette', c1:'#fcd34d', c2:'#78350f',
    desc:'لوجو وألوان وخطوط، بشكل موحد على كل حاجة.',
    bullets:['لوجو بصيغ متعددة','نظام ألوان وخطوط','تطبيق الهوية على السوشيال','ملف هوية مرتب للتسليم']
  },
  {
    id:'video-edit', name:'مونتاج فيديو · حتى دقيقة', cat:'media', catLabel:'محتوى ومونتاج',
    price:1200, icon:'film', c1:'#67e8f9', c2:'#164e63',
    desc:'مونتاج مرتب بمؤثرات وانتقالات وتصحيح ألوان وصوت.',
    bullets:['قص ومونتاج مرتب','مؤثرات وانتقالات','تصحيح ألوان وصوت','تسليم بجودة عالية']
  },
  {
    id:'copywriting', name:'كتابة محتوى ووصف خدمات', cat:'media', catLabel:'محتوى ومونتاج',
    price:800, icon:'pen', c1:'#fdba74', c2:'#7c2d12',
    desc:'كلام واضح يوصف شغلك وخدماتك من غير حشو.',
    bullets:['وصف الخدمات بكلام واضح','نصوص صفحات الموقع','صياغة إعلانات قصيرة','مراجعة لغوية قبل التسليم']
  },
  {
    id:'social-month', name:'إدارة صفحة سوشيال · شهر', cat:'bundle', catLabel:'باقات',
    price:2000, icon:'megaphone', c1:'#c4b5fd', c2:'#3b0764',
    desc:'خطة محتوى شهرية، تصميم البوستات، والنشر.',
    bullets:['خطة محتوى للشهر','تصميم بوستات','كتابة الكابشن','متابعة الردود والتواصل']
  },
  {
    id:'launch-bundle', name:'باقة إطلاق كاملة', cat:'bundle', catLabel:'باقات',
    price:13000, icon:'spark', c1:'#f9a8d4', c2:'#831843',
    desc:'موقع + هوية + محتوى في باقة واحدة، جاهزة للانطلاق.',
    bullets:['موقع تعريفي أو متجر','هوية بصرية كاملة','نصوص وكتابة المحتوى','دعم وتعديلات بعد التسليم']
  }
];
