import {
  Stethoscope,
  HeartPulse,
  Syringe,
  Baby,
  type LucideIcon,
  BriefcaseMedical,
  Users,
  Activity,
  PlusSquare,
  FlaskConical,
  HeartHandshake,
  Hospital,
  Bandage,
  TestTube2,
  Droplets,
  Snail,
  Home,
  Info,
  Mail,
} from 'lucide-react';
import type { ComponentType } from 'react';

export const navLinks = [
  { href: '/', label: 'الرئيسية', icon: Home },
  { href: '/services', label: 'الخدمات', icon: Stethoscope },
  { href: '/nurses', label: 'الممرضين', icon: Users },
  { href: '/about', label: 'من نحن', icon: Info },
  { href: '/contact', label: 'تواصل معنا', icon: Mail },
];

export type Service = {
  title: string;
  description: string[];
  icon: ComponentType<{ className?: string }>;
  price: string;
};

export type ServiceCategory = {
  category: string;
  icon: LucideIcon;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    category: 'خدمات التمريض العامة',
    icon: Stethoscope,
    services: [
      {
        title: 'إعطاء حقنة (ضرب إبرة)',
        price: '1,000 ر.ي',
        description: ['لإعطاء الحقن العضلية أو الوريدية حسب الوصفة الطبية. تتطلب وصفة طبية حديثة والدواء المطلوب.'],
        icon: Syringe,
      },
      {
        title: 'قياس ضغط الدم',
        price: '800 ر.ي',
        description: ['فحص دقيق لضغط الدم مع تقديم إرشادات أولية وتسجيل القراءة.'],
        icon: HeartPulse,
      },
      {
        title: 'قياس السكر',
        price: '800 ر.ي',
        description: ['فحص سريع لمستوى الجلوكوز في الدم مع نصائح للمريض (يفضل الصيام أو حسب تعليمات الطبيب).'],
        icon: Droplets,
      },
      {
        title: 'العناية بالجروح',
        price: '1,200 – 1,500 ر.ي',
        description: ['تنظيف وتضميد الجروح المختلفة، وتتطلب تقييمًا مبدئيًا ونوع الضمادات الموصوفة.'],
        icon: Bandage,
      },
    ],
  },
  {
    category: 'الرعاية المتخصصة',
    icon: BriefcaseMedical,
    services: [
      {
        title: 'رعاية ما بعد العمليات',
        price: '1,500 ر.ي / ساعة',
        description: ['تشمل متابعة الجرح، إدارة الألم، والمساعدة على الحركة. تتطلب تقريرًا طبيًا وتعليمات الخروج من المستشفى.'],
        icon: PlusSquare,
      },
      {
        title: 'رعاية الأمراض المزمنة',
        price: '1,200 ر.ي / ساعة',
        description: ['لمتابعة حالات الضغط والسكري والقلب، وتشمل مراقبة الحالة وتقديم التوصيات الوقائية.'],
        icon: Activity,
      },
      {
        title: 'تصفية دورية (غسيل كلوي)',
        price: '2,000 ر.ي / ساعة',
        description: ['متابعة المرضى أثناء جلسات الغسيل الكلوي المنزلية أو في المركز.'],
        icon: Snail,
      },
      {
        title: 'رعاية كبار السن',
        price: '1,000 ر.ي / ساعة',
        description: ['تشمل النظافة والمرافقة في المنزل، وتتطلب تقييمًا أوليًا وخطة رعاية واضحة.'],
        icon: Users,
      },
      {
        title: 'رعاية حالات الولادة',
        price: '2,500 ر.ي / ساعة',
        description: ['للأم والمولود في المنزل (قبل/بعد الولادة)، وتتطلب تعليمات الطبيب.'],
        icon: Baby,
      },
      {
        title: 'مرافقة طبية للمستشفى',
        price: '1,000 ر.ي / ساعة',
        description: ['تشمل التنقل والمرافقة للمواعيد الطبية وتقديم الدعم أثناء الانتظار.'],
        icon: Hospital,
      },
    ],
  },
  {
    category: 'الخدمات المتقدمة',
    icon: HeartHandshake,
    services: [
      {
        title: 'إعطاء محلول وريدي (IV)',
        price: '2,000 ر.ي / كيس',
        description: ['تركيب الكانيولا ومتابعة المحاليل الموصوفة.'],
        icon: Syringe,
      },
      {
        title: 'تركيب قسطرة بولية',
        price: '2,500 ر.ي',
        description: ['تركيب أو استبدال القسطرة بأنواعها مع تعقيم كامل.'],
        icon: PlusSquare,
      },
       {
        title: 'إزالة قسطرة بولية',
        price: '1,000 ر.ي',
        description: ['إزالة القسطرة بأمان وسهولة بواسطة ممرض مختص.'],
        icon: PlusSquare,
      },
      {
        title: 'تركيب كانيولا',
        price: '1,000 ر.ي',
        description: ['تركيب مسار وريدي بشكل آمن واحترافي.'],
        icon: Syringe,
      },
      {
        title: 'سحب عينات مخبرية',
        price: '5,000 – 8,000 ر.ي',
        description: ['سحب عينات الدم أو البول في المنزل وفقًا لطلب الطبيب.'],
        icon: TestTube2,
      },
    ]
  },
];


export type Testimonial = {
  name: string;
  comment: string;
};

export type Nurse = {
    id: string;
    name: string;
    specialization: string;
    experience: string;
    rating: number;
    reviews: number;
    distance: number; // in kilometers
    services: string[];
    status: 'available' | 'busy' | 'unavailable';
    waitTime?: string;
    highlight: string;
    avatar: string;
    testimonials: Testimonial[];
}

export const nurses: Nurse[] = [
  {
    id: 'N1',
    name: 'وليد بن قبوس',
    specialization: 'خدمات التمريض',
    experience: '7 سنوات',
    rating: 4.9,
    reviews: 120,
    distance: 3.5,
    services: ['إعطاء الحقن', 'قياس العلامات الحيوية', 'العناية بالجروح البسيطة', 'تركيب المغذيات'],
    status: 'available',
    highlight: 'دقيق في مواعيده ومتعاون جداً',
    avatar: 'nurse-1',
    testimonials: [
      { name: 'عبدالله العامري', comment: 'خدمة ممتازة واحترافية عالية، دقيق في مواعيده ومتعاون جداً.' },
      { name: 'فاطمة النهدي', comment: 'أفضل ممرض تعاملت معه، يشرح كل شيء بوضوح وصبر.' },
    ],
  },
  {
    id: 'N2',
    name: 'ماريا باجبير',
    specialization: 'رعاية أمراض مزمنة',
    experience: '5 سنوات',
    rating: 4.8,
    reviews: 95,
    distance: 8.2,
    services: ['قياس السكر', 'متابعة الضغط', 'إعطاء الأدوية', 'العناية بالقدم السكرية'],
    status: 'busy',
    waitTime: 'انتظار 45 دقيقة',
    highlight: 'ممرضة رائعة وصبورة',
    avatar: 'nurse-2',
    testimonials: [
      { name: 'سالمين بن محفوظ', comment: 'ممرضة رائعة وصبورة، تهتم بوالدتي بشكل استثنائي.' },
      { name: 'عائشة الكندي', comment: 'محترفة جداً في التعامل مع مرضى السكري.' },
    ],
  },
  {
    id: 'N3',
    name: 'شروق صالح',
    specialization: 'العناية بالجروح',
    experience: '6 سنوات',
    rating: 4.7,
    reviews: 88,
    distance: 1.8,
    services: ['تغيير الضمادات', 'تنظيف الجروح', 'متابعة الشفاء'],
    status: 'available',
    highlight: 'تهتم بأدق التفاصيل أثناء العناية بالجروح',
    avatar: 'nurse-3',
    testimonials: [
        { name: 'أحمد باوزير', comment: 'تهتم بأدق التفاصيل أثناء العناية بالجروح، يدها خفيفة جداً.' },
        { name: 'نورة الكثيري', comment: 'ساعدتني على الشفاء بسرعة بعد العملية، شكراً جزيلاً.' },
    ]
  },
  {
    id: 'N4',
    name: 'سلطان باهبري',
    specialization: 'رعاية كبار السن',
    experience: '10 سنوات',
    rating: 4.9,
    reviews: 150,
    distance: 12.0,
    services: ['المساعدة في النظافة الشخصية', 'إدارة الأدوية', 'الدعم النفسي'],
    status: 'unavailable',
    highlight: 'أكثر من رائع، شكراً لجهودك',
    avatar: 'nurse-4',
    testimonials: [
        { name: 'علي بامطرف', comment: 'أكثر من رائع، شكراً لجهودك في رعاية والدي.' },
        { name: 'مريم العكبري', comment: 'صبور وحنون جداً مع كبار السن، أنصح به بشدة.' },
    ]
  },
  {
    id: 'N5',
    name: 'جنى القعيطي',
    specialization: 'رعاية أطفال',
    experience: '4 سنوات',
    rating: 4.6,
    reviews: 72,
    distance: 5.5,
    services: ['رعاية حديثي الولادة', 'إعطاء التطعيمات', 'متابعة النمو'],
    status: 'busy',
    waitTime: 'انتظار 20 دقيقة',
    highlight: 'لطيفة جداً مع الأطفال',
    avatar: 'testimonial-2', // Placeholder, assuming same as a testimonial avatar
    testimonials: [
        { name: 'هند باطرفي', comment: 'لطيفة جداً مع الأطفال وتعرف كيف تتعامل معهم.' },
        { name: 'عمر العمودي', comment: 'ابني لم يعد يخاف من الإبر بفضلها.' },
    ]
  },
    {
    id: 'N6',
    name: 'هبة باسلوم',
    specialization: 'رعاية أمراض مزمنة',
    experience: '3 سنوات',
    rating: 4.0,
    reviews: 90,
    distance: 2.5,
    services: ['تغيير الضمادات', 'تنظيف الجروح', 'متابعة الشفاء'],
    status: 'available',
    highlight: 'اهتمام كبير بالتفاصيل',
    avatar: 'nurse-female-generic-1', // New placeholder
    testimonials: [
        { name: 'صالحة بن هلابي', comment: 'ممرضة ممتازة ومتابعتها دقيقة لحالة والدتي.' },
        { name: 'عبدالقادر السقاف', comment: 'محترفة في عملها وتجيب على كل الاستفسارات.' },
    ]
  },
    {
    id: 'N7',
    name: 'خولة الزبيدي',
    specialization: 'رعاية أمراض الحروق',
    experience: '5 سنوات',
    rating: 4.7,
    reviews: 110,
    distance: 7.1,
    services: ['المساعدة في النظافة الشخصية', 'إدارة الأدوية', 'الدعم النفسي'],
    status: 'unavailable',
    highlight: 'أكثر من رائع، شكراً لجهودك',
    avatar: 'nurse-female-generic-2', // New placeholder
    testimonials: [
        { name: 'فرج باعشن', comment: 'خبرتها في التعامل مع الحروق واضحة، عمل متقن.' },
        { name: 'فايزة بارجاء', comment: 'قدمت دعماً نفسياً كبيراً لابنتي أثناء فترة العلاج.' },
    ]
  },
    {
    id: 'N8',
    name: 'جنى بن ماضي',
    specialization: 'رعاية أطفال',
    experience: '4 سنوات',
    rating: 4.6,
    reviews: 99,
    distance: 4.0,
    services: ['رعاية حديثي الولادة', 'إعطاء التطعيمات', 'متابعة النمو'],
    status: 'busy',
    waitTime: 'انتظار 20 دقيقة',
    highlight: 'لطيفة جداً مع الأطفال',
    avatar: 'nurse-female-generic-3', // New placeholder
    testimonials: [
        { name: 'أسماء بن وبر', comment: 'تجربتنا معها كانت ممتازة في رعاية طفلنا حديث الولادة.' },
        { name: 'حسن الجفري', comment: 'حنونة جداً على الأطفال، أنصح بها.' },
    ]
  }
];

export const testimonials = [
  {
    name: 'خالد العتيبي',
    role: 'مستخدم',
    avatar: 'testimonial-1',
    comment:
      'خدمة ممتازة وفريق محترف. الممرضة كانت متعاونة جداً مع والدي. شكراً نبض جوار.',
  },
  {
    name: 'سارة القحطاني',
    role: 'مستخدمة',
    avatar: 'testimonial-2',
    comment:
      'تجربة رائعة ومريحة. تم تركيب المحلول في المنزل بكل سهولة ويسر. أنصح بهم بشدة.',
  },
  {
    name: 'محمد الغامدي',
    role: 'مستخدم',
    avatar: 'testimonial-3',
    comment:
      'التزام بالمواعيد واحترافية عالية. الموقع سهل الاستخدام وعملية الحجز كانت سريعة.',
  },
];
