import portrait from "@/assets/ahmed-portrait.png.asset.json";
import academyBranding from "@/assets/portfolio/academy-branding.png.asset.json";
import alAhlyPoster from "@/assets/portfolio/al-ahly-poster.png.asset.json";
import bmwPoster from "@/assets/portfolio/bmw-automotive-poster.png.asset.json";
import bookCovers from "@/assets/portfolio/book-covers-series.png.asset.json";
import mcdonaldsCampaign from "@/assets/portfolio/mcdonalds-campaign.png.asset.json";
import sparklePoster from "@/assets/portfolio/sparkle-energy-poster.png.asset.json";
import stingBrand from "@/assets/portfolio/sting-energy-brand.png.asset.json";
import genterBrand from "@/assets/portfolio/genter-athlete-brand.png.asset.json";
import elKhalBrand from "@/assets/portfolio/el-khal-brand.png.asset.json";

export const PORTRAIT_URL = portrait.url;

export const BIO = {
  name: "احمد ياسر عمار",
  nameLatin: "Ahmed Yasser Ammar",
  title: "جرافيك ديزاينر",
  tagline: "عبقري التصميم والجرافيك ديزاين",
  about:
    "احمد ياسر عمار جرافيك ديزاينر مشهور بدأ العمل في الجرافيك ديزاين في سنة 2022، وواصل بناء أسلوب بصري واضح يمزج بين الدراما، الدقة، والحضور الإعلاني القوي، حتى صارت أعماله أقرب إلى حملات كاملة لا مجرد تصميمات منفردة.",
  statement:
    "احمد عمار، أو الشهير بـ«عنكبوت»، مصمم جرافيك وكاتب ومؤدٍ موسيقي شاب متعدد المواهب. بنى حضوره على الدمج بين الفكرة الإبداعية، المعالجة البصرية الجريئة، وفهم احتياجات البراند، فقدم أعمالاً في الحملات الإعلانية، الهوية البصرية، الأغلفة، والمواد الترويجية بأسلوب يحمل توقيعاً خاصاً لا يُخطئه المتلقي.",
  age: 20,
  location: "القاهرة",
  nationality: "مصري",
  education: "طالب بجامعة الأزهر",
  occupation: "جرافيك ديزاين",
  skills: ["Art Direction", "Brand Identity", "Advertising Design", "Social Media", "AI Automation", "Creative Writing"],
  email: "ymar8235@gmail.com",
  phone: "+201153943689",
  whatsapp: "https://wa.me/201153943689",
  facebook: "https://www.facebook.com/share/1D2pP1yudQ/",
  instagram: "https://www.instagram.com/ahmmedspider?igsh=b21yNWg5NG0xMWZ5",
};

export type PortfolioCategory =
  | "Social Media Designs"
  | "Branding & Visual Identity"
  | "Posters & Advertising Campaigns"
  | "Other Projects";

export type PortfolioProject = {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  year: string;
  client: string;
  image: string;
  alt: string;
  description: string;
  tags: string[];
  featuredRank: number;
};

export const PORTFOLIO_CATEGORIES: Array<{
  key: PortfolioCategory;
  title: string;
  description: string;
}> = [
  {
    key: "Branding & Visual Identity",
    title: "Branding & Visual Identity",
    description: "أنظمة بصرية متكاملة تبني هوية واضحة وقابلة للتوسع عبر كل نقاط التماس.",
  },
  {
    key: "Posters & Advertising Campaigns",
    title: "Posters & Advertising Campaigns",
    description: "ملصقات وحملات إعلانية تعتمد على الفكرة، التأثير، والقيمة التجارية.",
  },
  {
    key: "Social Media Designs",
    title: "Social Media Designs",
    description: "تصميمات موجهة للمنصات الرقمية مع رسالة سريعة وحضور بصري قوي.",
  },
  {
    key: "Other Projects",
    title: "Other Projects",
    description: "مشاريع متنوعة تُظهر المرونة الإبداعية واتساع النطاق الفني.",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "mcdonalds-campaign",
    title: "حملة ماكدونالدز — قضمة منه تنسيك نفسك",
    subtitle: "حملة إعلانية متكاملة تجمع الملصق الرئيسي، السوشيال، المطبوعات، والتطبيقات البيئية.",
    category: "Posters & Advertising Campaigns",
    year: "2026",
    client: "McDonald's Concept Campaign",
    image: mcdonaldsCampaign.url,
    alt: "لوحة عرض لحملة ماكدونالدز مع عناصر الهوية الإعلانية الكاملة",
    description: "معالجة بصرية ساخنة ومباشرة تُحوّل لقطة المنتج إلى فكرة حملة كاملة ذات قابلية عالية للانتشار.",
    tags: ["Campaign", "Outdoor", "Food Design"],
    featuredRank: 4,
  },
  {
    id: "academy-branding",
    title: "هوية أكاديمية التفوق",
    subtitle: "هوية بصرية متكاملة تشمل الشعار، الأدوات المكتبية، المطبوعات، والمواد الترويجية.",
    category: "Branding & Visual Identity",
    year: "2026",
    client: "أكاديمية التفوق",
    image: academyBranding.url,
    alt: "هوية بصرية كاملة لأكاديمية التفوق تشمل المطبوعات والمنتجات المكتبية",
    description: "نظام بصري مؤسسي يجمع بين الوقار، الثقة، والمرونة التطبيقية على مختلف المواد.",
    tags: ["Branding", "Identity System", "Print"],
    featuredRank: 5,
  },
  {
    id: "al-ahly-poster",
    title: "حلمك مستنيك",
    subtitle: "ملصق ترويجي رياضي بطابع سينمائي يركز على الحلم والطموح والانتماء.",
    category: "Posters & Advertising Campaigns",
    year: "2026",
    client: "Al Ahly Academy Concept",
    image: alAhlyPoster.url,
    alt: "ملصق رياضي لطفل يرتدي قميص الأهلي مع تأثيرات ضوئية ونارية",
    description: "تكوين درامي يربط بين الأداء الرياضي والحلم الشخصي ضمن مشهد بصري مشحون بالعاطفة والطاقة.",
    tags: ["Sports", "Poster", "Cinematic"],
    featuredRank: 6,
  },
  {
    id: "book-covers-series",
    title: "سلسلة أغلفة روائية",
    subtitle: "معالجة طباعية جريئة لأغلفة مجموعة كتب بأسلوب بصري موحّد وقابل للتكرار.",
    category: "Other Projects",
    year: "2025",
    client: "Editorial Concept",
    image: bookCovers.url,
    alt: "أربعة أغلفة كتب حمراء بتصميم طباعي جريء ورأس ببصمة سوداء",
    description: "حل طباعي مكثف يقدّم هوية موحدة لسلسلة كاملة مع تنويع الأسماء والعناوين دون كسر النسق.",
    tags: ["Editorial", "Book Cover", "Typography"],
    featuredRank: 7,
  },
  {
    id: "bmw-poster",
    title: "BMW 2 Series Coupe",
    subtitle: "ملصق إعلاني للسيارات بروح فاخرة يوازن بين القوة، التفاصيل التقنية، والهيمنة البصرية.",
    category: "Posters & Advertising Campaigns",
    year: "2025",
    client: "BMW Concept Poster",
    image: bmwPoster.url,
    alt: "ملصق سيارة BMW أبيض مع تفاصيل داخلية وخارجية في تكوين فاخر",
    description: "بناء طبقات من الصورة والنص لإبراز المنتج بأسلوب أقرب إلى إعلانات المجلات العالمية.",
    tags: ["Automotive", "Poster", "Luxury"],
    featuredRank: 8,
  },
  {
    id: "sparkle-poster",
    title: "Sparkle Energy Launch",
    subtitle: "تصميم إطلاق بصري لمشروب طاقة مع معالجة نيون حمراء وتكوين مخصص للمنصات الرقمية.",
    category: "Social Media Designs",
    year: "2025",
    client: "Sparkle Energy Concept",
    image: sparklePoster.url,
    alt: "ملصق لمشروب طاقة أحمر على منصة معدنية مع إضاءة نيون وخلفية كهربائية",
    description: "تركيبة بصرية مصممة للانتباه السريع والانتشار على الشاشات العمودية والإعلانات الرقمية.",
    tags: ["Social", "Launch", "Product Poster"],
    featuredRank: 9,
  },
  {
    id: "sting-energy-brand",
    title: "حملة Sting — اشحن طاقتك",
    subtitle: "حملة براند متكاملة لمشروب طاقة تشمل الشعار، الإعلانات الخارجية، السوشيال، التغليف، والمنتجات الترويجية.",
    category: "Branding & Visual Identity",
    year: "2026",
    client: "Sting Energy Concept Campaign",
    image: stingBrand.url,
    alt: "لوحة عرض حملة Sting الإعلانية بهوية حمراء وأزرق نيون",
    description: "نظام حملة كامل يربط بين الفكرة العاطفية التحفيزية، الهوية الجريئة، والامتداد عبر كل نقاط التماس من العلبة حتى الإعلانات الخارجية.",
    tags: ["Campaign", "Branding", "Energy Drink"],
    featuredRank: 1,
  },
  {
    id: "genter-athlete-brand",
    title: "هوية Genter Athlete",
    subtitle: "هوية كاملة لعلامة جيم تشمل الشعار، الأيقونات، التطبيقات على الملابس، المعدات، والمواد الترويجية.",
    category: "Branding & Visual Identity",
    year: "2026",
    client: "Genter Athlete",
    image: genterBrand.url,
    alt: "هوية بصرية كاملة لعلامة Genter Athlete الرياضية بأسود وأصفر",
    description: "نظام بصري قوي ومنضبط يجمع بين الجرأة والاحتراف، مع توسعة كاملة من الشعار حتى تصاميم المعدات والقمصان والبطاقات.",
    tags: ["Branding", "Sports", "Identity System"],
    featuredRank: 2,
  },
  {
    id: "el-khal-brand",
    title: "هوية مطعم El Khal",
    subtitle: "هوية مطعم شعبية بطابع عائلي دافئ تشمل الشعار، التغليف، السوشيال، والتطبيقات البيئية.",
    category: "Branding & Visual Identity",
    year: "2026",
    client: "El Khal Restaurant",
    image: elKhalBrand.url,
    alt: "هوية مطعم El Khal الكاملة بشخصية الشيف وألوان حمراء وذهبية",
    description: "هوية بصرية متكاملة تعكس الأصالة والجودة والدفء العائلي، مصممة لتترك انطباعاً قوياً وتبني علاقة طويلة الأمد مع العملاء.",
    tags: ["Branding", "Restaurant", "Packaging"],
    featuredRank: 3,
  },
];

export const FEATURED_PROJECTS = [...PORTFOLIO_PROJECTS]
  .sort((a, b) => a.featuredRank - b.featuredRank)
  .slice(0, 6);

export const CATEGORY_SECTIONS = PORTFOLIO_CATEGORIES.map((category) => ({
  ...category,
  projects: PORTFOLIO_PROJECTS.filter((project) => project.category === category.key),
}));

export const SERVICES = [
  {
    icon: "palette",
    title: "Brand Identity",
    text: "بناء هويات بصرية متماسكة تبدأ من الشعار وتمتد إلى كل التطبيقات المطبوعة والرقمية.",
  },
  {
    icon: "megaphone",
    title: "Advertising Campaigns",
    text: "تصميم حملات بصرية كاملة للمطاعم، المنتجات، والمشاريع التي تحتاج حضوراً إعلانياً قوياً.",
  },
  {
    icon: "layout-template",
    title: "Social & Visual Systems",
    text: "أنظمة منشورات وقوالب مرنة تحافظ على شخصية البراند وتدعم الاستمرارية عبر المنصات.",
  },
  {
    icon: "sparkles",
    title: "Creative Direction",
    text: "صياغة فكرة العمل بصرياً من أول الإحساس حتى التنفيذ النهائي مع عناية بالتفاصيل والحِرفة.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "أكثر ما يميّز أحمد أنه لا يسلّم مجرد تصميم جميل، بل يبني فكرة كاملة تجعل المشروع يبدو أكبر وأكثر احترافية.",
    name: "صاحب مشروع غذائي",
    role: "عميل حملات إعلانية",
  },
  {
    quote:
      "قدرته على تنظيم العناصر، إبراز المنتج، وصناعة هوية متماسكة جعلت التنفيذ النهائي أقرب إلى مستوى وكالات كبرى.",
    name: "مدير براند تعليمي",
    role: "Branding & Identity",
  },
  {
    quote:
      "عنده حس سينمائي واضح في الملصق، وفي نفس الوقت يفهم السوق والرسالة التجارية بشكل عملي جداً.",
    name: "شريك إبداعي",
    role: "Art Direction Collaboration",
  },
];

export const COUNTERS = [
  {
    value: 50,
    suffix: "+",
    label: "مشروع مكتمل",
    note: "حملات، ملصقات، هويات، وأعمال نشر متنوعة.",
  },
  {
    value: 24,
    suffix: "+",
    label: "عميل وتعاون",
    note: "تجارب عمل عبر قطاعات مختلفة وبأساليب متعددة.",
  },
  {
    value: 4,
    suffix: "+",
    label: "سنوات خبرة",
    note: "رحلة متواصلة في بناء أسلوب بصري واضح ومتطور.",
  },
];

export const TIMELINE = [
  { year: "2022", title: "بداية المسيرة", text: "الانطلاق في عالم الجرافيك ديزاين وصقل الأدوات الأولى وبناء الحس البصري." },
  { year: "2023", title: "تأسيس فريق العناكب", text: "إطلاق فريق العناكب والعمل على أولى المشاريع الجماعية وتوسيع نطاق التنفيذ." },
  { year: "2024", title: "اعتراف أوسع بالمستوى", text: "ترسيخ الاسم كأحد المصممين الشباب اللافتين مع أعمال أكثر نضجاً وحضوراً." },
  { year: "2026", title: "مرحلة التوسع", text: "تحويل البورتفوليو إلى منصة عرض ناضجة تشمل الهوية، الحملات، والتجارب الإعلانية المتكاملة." },
];

export const STATS = [
  { value: "50+", label: "مشروع بصري" },
  { value: "24+", label: "عميل وتعاون" },
  { value: "4+", label: "سنوات خبرة" },
  { value: "6", label: "أعمال مميزة حالياً" },
];
