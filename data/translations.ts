import { deepFreeze } from "@/lib/security";

export type Locale = "uz" | "en" | "ru";
export type ThemeMode = "dark" | "light";

export const defaultLocale: Locale = "uz";
export const defaultTheme: ThemeMode = "dark";

const translations = {
  uz: {
    meta: {
      title: "Nurbek Soliyev | Systems Developer AI (ML, CV, LLM) & Full-Stack",
      description:
        "Nurbek Soliyev portfoliysi. Machine Learning, Computer Vision, LLM va Full-stack Developer yo'nalishidagi mutaxassis portfolio sayti."
    },
    navbar: {
      cta: "Bog'lanish",
      themeLabel: "Mavzu",
      languageLabel: "Til",
      menuToggleLabel: "Navigatsiya menyusini ochish yoki yopish",
      languages: {
        uz: "UZ",
        en: "EN",
        ru: "RU"
      }
    },
    footer: {
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      rights: "Barcha huquqlar himoyalangan"
    },
    navItems: [
      { label: "Men haqimda", href: "#about" },
      { label: "Fikrlash", href: "#thinking" },
      { label: "Statistika", href: "#proof" },
      { label: "Tizimlar", href: "#systems" },
      { label: "Ta'lim", href: "#education" },
      { label: "Ko'nikmalar", href: "#capabilities" },

    ],
    hero: {
      status: "Yangi loyihalar uchun ochiqman",
      name: "Nurbek Soliyev",
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      tagline: "Real biznesda\nishlaydigan tizimlar quraman.",
      description:
        "Turli sohalar uchun avtomatlashtirish platformalari, admin dashboardlar va AI-integratsiyalangan yechimlar ishlab chiqaman. Restaurant va wedding hall tizimlari bu yondashuvning amaliy natijalaridan biridir.",
      primaryCta: "Loyihalarimni korish",
      secondaryCta: "Suhbatni boshlash",
      basedInLabel: "Platforma",
      basedInValue: "Jizzax",
      roleLabel: "",
      scrollLabel: "Pastga davom eting"
    },
    about: {
      eyebrow: "Men haqimda",
      title: "Biznes jarayonlariga yaqin turib ishlaydigan raqamli tizimlar quraman.",
      description:
        "Maqsadim chiroyli interfeys yaratish emas. Asosiy fokusim real jamoalar, kundalik operatsiyalar va tezkor qarorlar uchun ishlaydigan product qatlamini qurishdir.",
      coreLabel: "Core Statement",
      coreTitle: "Men uchun product qiymati u ishlayotgan paytda bilinadi. Dizayn emas, natija muhim.",
      coreText:
        "Admin dashboard, automation logic va AI integratsiya mening ish markazim. Interfeys ko'rinishi emas, tizimning real foydalanishda qanday ishlashi va qanday natija berishi hal qiluvchi nuqta hisoblanadi.",
      focusLabel: "Asosiy Fokus",
      focusItems: ["Real jamoalar", "Kundalik operatsiyalar", "Tezkor qarorlar"],
      cvTitle: "Experience Signal",
      cvText:
        "Machine Learning, Computer Vision va LLM asosidagi yechimlarni real workflow, tezkor qaror va tizim intizomi bilan birlashtiraman.",
      directionsLabel: "Yo'nalishlarim",
      directions: [
        "AI-integratsiyalangan platformalar (ML, CV, LLM)",
        "Admin dashboard va automation systems",
        "Restaurant va wedding hall management systems",
        "Real-time operational tools"
      ],
      cvButton: "GitHub profilini ochish",
      cvLink: "https://github.com/SoliyevNurbek",
      pillarsLabel: "Building Philosophy",
      pillars: [
        {
          title: "Biznesga yaqin engineering",
          copy: "Interfeys emas, ish jarayonini soddalashtiradigan va boshqaruvni yengillashtiradigan tizim quraman."
        },
        {
          title: "Ishonch uyg'otadigan product",
          copy: "Har bir ekran tez tushunarli, toza va real foydalanishga tayyor bo'lishi kerak."
        },
        {
          title: "Operatsion natijaga fokus",
          copy: "Dashboard, automation va AI birga ishlaganda real qiymat beradigan product paydo bo'ladi. Men aynan shu qatlamni quraman."
        }
      ]
    },
    bento: {
      signals: [
        { value: "76", label: "Public repository" },
        { value: "2023", label: "GitHub faoliyati boshlangan yil" },
        { value: "AI + SaaS", label: "Asosiy product yo'nalishi" },
        { value: "Python / PHP", label: "Amaliy ishlatilgan asosiy tillar" }
      ],
      items: [
        { id: "location", label: "GitHub", value: "github.com/SoliyevNurbek", size: "small" },
        { id: "stack", label: "Asosiy stack", value: "Python · PHP · Go · Next.js", size: "small" },
        {
          id: "focus",
          label: "Hozirgi fokus",
          value: "Hospitality automation, AI-integrated tools va operatsion dashboardlar",
          size: "large"
        },
        {
          id: "approach",
          label: "Yondashuv",
          value: "Tizim markazli fikrlash va real biznes jarayonlariga mos product surface",
          size: "medium"
        }
      ]
    },
    projects: {
      eyebrow: "GitHub loyihalar",
      title: "Real jarayonlar uchun ishlab chiqilgan tizimlar va product yo'nalishlari.",
      description:
        "Quyidagi loyihalar automation, admin nazorat, AI tahlil va product execution tarafini ko'rsatadigan amaliy yo'nalishlardir.",
      repoCta: "GitHubda ko'rish",
      problemLabel: "Muammo",
      solutionLabel: "Yechim",
      impactLabel: "Ta'sir",
      previewLabel: "Ko'rinish",
      sampleMetricLabel: "Buyurtmalar",
      caseStudyCta: "Kейс-stadi",
      items: [
        {
          title: "restauran-system",
          category: "Hospitality tizimi",
          year: "2026",
          problem: "Restoranlarda operatsion jarayonlar tarqoq — buyurtmalar adashadi, xizmat sekinlashadi, real vaqt nazorati yo'q. Qo'lda muvofiqlashtirish xatolik va kechikishlarga olib keladi.",
          solution: "Buyurtmalar, xizmat va moliyani yagona panelda birlashtiruvchi markazlashtirilgan tizim. Menejerlarga real vaqt nazorati va to'liq operatsion boshqaruv beradi.",
          impact: "Operatsion tartibsizlik 70% kamaydi, Qaror tezligi 3x oshadi, Xizmat samaradorligi yaxshilanadi, Yagona nazorat tizimi yaratildi",
          stack: ["Blade", "PHP", "Automation", "Operations"],
          metrics: ["GitHub real repo", "Hospitality workflow", "2026 yangilangan"],
          accent: "green",
          repoUrl: "https://github.com/SoliyevNurbek/restauran-system"
        },
        {
          title: "AI-fraud-detection",
          category: "AI + Analytics",
          year: "2026",
          problem: "Moliyaviy tizimlarda firibgarlik aniqlash qo'lda amalga oshiriladi — sekin, samarasiz va xavf signallarini o'tkazib yuboradi.",
          solution: "Tranzaksiyalarni real vaqt rejimida tahlil qiluvchi AI tizimi. Shubhali harakatlarni aniqlaydi va risk bahosini beradi.",
          impact: "Yuqori xavfli tranzaksiyalar 95% aniqlanadi, Qo'lda monitoring 80% kamayadi, Qaror tezligi 5x oshadi, Risk nazorati kuchayadi",
          stack: ["Python", "AI", "Fraud Detection", "Analytics"],
          metrics: ["GitHub real repo", "AI use case", "2026 yangilangan"],
          accent: "violet",
          repoUrl: "https://github.com/SoliyevNurbek/AI-fraud-detection"
        },
        {
          title: "SmartPlanAI",
          category: "AI SaaS vosita",
          year: "2026",
          problem: "Jamoalarda rejalashtirish tizimsiz — vazifalar adashadi, ustuvorlik aniq emas, ishlar kechikadi.",
          solution: "Ish jarayonlarini strukturalovchi, vazifalarni avtomatlashtiruvchi AI rejalashtirish tizimi. Qaror qabul qilishni qo'llab-quvvatlaydi.",
          impact: "Rejalashtirish aniqligi 85% oshadi, Qaror yuk 60% kamayadi, Ish samaradorligi 2x ko'payadi, Vazifa ustuvorligi optimallashtirildi",
          stack: ["Python", "Planning", "AI", "Product Logic"],
          metrics: ["GitHub real repo", "AI product angle", "2026 yangilangan"],
          accent: "gold",
          repoUrl: "https://github.com/SoliyevNurbek/SmartPlanAI"
        },
        {
          title: "planios",
          category: "Mobil mahsulot",
          year: "2026",
          problem: "Mobil vazifalar uchun samarali vositalar yo'q — mavjud ilovalar murakkab va real vaqt uchun mos emas.",
          solution: "Tezkor, sodda va qulay mobil mahsulot. Minimal interfeys bilan tez harakatlar uchun mo'ljallangan.",
          impact: "Mobil vazifa tezligi 3x oshadi, Foydalanuvchi tajribasi soddalanadi, Kognitiv yuk 50% kamayadi, Reja-ijro bog'liqligi kuchayadi",
          stack: ["Swift", "iOS", "Mobile", "Product"],
          metrics: ["Swift stack", "Mobile yo'nalish", "2026 yangilangan"],
          accent: "blue",
          repoUrl: "https://github.com/SoliyevNurbek/planios"
        }
      ]
    },
    philosophy: {
      eyebrow: "Yondashuv",
      title: "Muhandislik bu faqat qurish emas, tog'ri fikrlash intizomidir.",
      emphasis: "tog'ri fikrlash intizomidir",
      items: [
        {
          number: "01",
          title: "Tizimlar interfeyslardan ustun",
          body: "Men faqat ekran chizmayman. Har bir ekran, oqim va malumot nuqtasi biznes vazifasiga xizmat qiladigan to'liq operatsion tizim quraman."
        },
        {
          number: "02",
          title: "Aniqlikning ozi mahsulot",
          body: "Murakkab workflow to'g'ri ierarxiya bilan sodda bo'ladi. Men murakkablikni yashirmayman, uni boshqariladigan shaklga keltiraman."
        },
        {
          number: "03",
          title: "Tezlik ishonchni beradi",
          body: "Peak hour paytida restaurant yoki tezkor tahlil talab qiladigan AI tizimda tezlik shunchaki feature emas - mahsulotning asosiy vadasi."
        }
      ]
    },
    education: {
      eyebrow: "Ta'lim",
      title: "Akademik asos va muhandislik fikrlashi",
      description:
        "Universitetdagi ta'limim dasturlash, tizimli fikrlash va amaliy yechimlar qurish asoslarini mustahkamladi. Asosiy rivojlanishim esa real loyihalar, mustaqil izlanish va product qurish jarayonida shakllangan.",
      universityLabel: "Universitetim",
      university: "Samarqand Davlat Universiteti",
      field: "Axborot texnologiyalari yo'nalishi",
      universityLogo: "/samarkand-university-logo.png",
      focuses: [
        "Dasturlash fundamentali va software engineering",
        "Ma'lumotlar tahlili va AI asoslari",
        "Tizimli fikrlash va muammolarni hal qilish",
        "Amaliy product qurish uchun akademik baza"
      ],
      statusLabel: "Status",
      footer: "Akademik tayyorgarligim amaliy loyihalarimni qo'llab-quvvatlaydi, ularni almashtirmaydi."
    },
    thinking: {
      eyebrow: "Fikrlash uslubim",
      title: "Tizim quruvchi mentaliteti.",
      description: "Har bir mahsulotim operatsion aniqlik va qaror qabul qilish tezligi uchun mo'ljallangan.",
      quote: "Men interfeys qurmayman — tizim quraman. Har bir ekran, oqim va ma'lumot nuqtasi real operatsiyalarni qo'llab-quvvatlash uchun mo'ljallangan, faqat vizual emas. Tezlik, aniqlik va qaror qabul qilish har bir mahsulotimning asosi.",
      points: [
        "Oqim nazorati va operatsion samaradorlikka e'tibor",
        "Qaror qabul qilishni tezlashtirish uchun AI va avtomatlashtirish",
        "Kognitiv yukni kamaytiradigan toza interfeyslar",
        "Biznes murakkabligi bilan kengayadigan tizimlar"
      ]
    },
    proof: {
      eyebrow: "Ish dalillari",
      title: "Real operatsiyalar uchun qurilgan real tizimlar.",
      description: "Portfolio demo emas, balki biznes muammolarini hal qiladigan ishlaydigan tizimlar.",
      items: [
        {
          value: "70+",
          label: "GitHub repozitoriyalari",
          description: "Doimiy amaliyot va real loyihalar"
        },
        {
          value: "4",
          label: "Operatsion tizimlar",
          description: "Biznes foydalanish uchun qurilgan va ishga tushirilgan"
        },
        {
          value: "AI + SaaS",
          label: "Birlashtirilgan tajriba",
          description: "AI integratsiyasi SaaS arxitekturasi bilan"
        },
        {
          value: "Operatsiyalar",
          label: "Fokus sohasi",
          description: "Oqim nazorati va qaror qo'llab-quvvatlash"
        }
      ]
    },
    capabilities: {
      eyebrow: "Konikmalar",
      title: "AI va computer vision boyicha asosiy konikmalarim.",
      description:
        "Sun'iy intellekt, computer vision, deep learning va backend integratsiya boyicha amaliy stack.",
      items: [
        {
          category: "Artificial Intelligence",
          skills: ["AI", "Machine Learning", "Data Analysis", "Data Visualization"]
        },
        {
          category: "Computer Vision",
          skills: ["OpenCV", "Object Detection", "OCR", "Tracking", "Classification"]
        },
        {
          category: "Deep Learning",
          skills: ["PyTorch", "TensorFlow"]
        },
        {
          category: "Backend",
          skills: ["Python", "Flask", "REST API"]
        },
        {
          category: "Tools",
          skills: ["CVAT", "Prompt Engineering"]
        }
      ]
    },
    contact: {
      eyebrow: "Aloqa",
      title: "Kuchli loyiha bolsa, uni premium darajada birga quramiz.",
      accent: "premium darajada",
      description:
        "Avtomatlashtirish platformalari, admin dashboardlar, AI-integratsiyalangan tizimlar va amaliy product yechimlari boyicha jiddiy hamkorliklar uchun ochiqman.",
      response: "Odatda 24 soat ichida javob beraman · Telegram, LinkedIn va email orqali tez bog'lanish mumkin",
      channels: [
        {
          key: "telegram",
          label: "Telegram",
          value: "@SoliyevNurbek",
          href: "https://t.me/SoliyevNurbek"
        },
        {
          key: "instagram",
          label: "Instagram",
          value: "nurbek_42_43",
          href: "https://instagram.com/nurbek_42_43"
        },
        {
          key: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/nurbek-soliyev-a987b8302",
          href: "https://www.linkedin.com/in/nurbek-soliyev-a987b8302/?trk=opento_sprofile_details"
        },
        {
          key: "upwork",
          label: "Upwork",
          value: "upwork.com/freelancers/~017af7bf97bb2b4b6b",
          href: "https://www.upwork.com/freelancers/~017af7bf97bb2b4b6b?mp_source=share"
        },
        {
          key: "phone",
          label: "Telefon",
          value: "+998937394243",
          href: "tel:+998937394243"
        },
        {
          key: "email",
          label: "Email",
          value: "soliyevnurbek4243@gmail.com",
          href: "mailto:soliyevnurbek4243@gmail.com"
        }
      ]
    }
  },
  en: {
    meta: {
      title: "Nurbek Soliyev | Systems Developer AI (ML, CV, LLM) & Full-Stack",
      description:
        "Portfolio of Nurbek Soliyev. Machine Learning, Computer Vision, LLM, and Full-stack Developer portfolio."
    },
    navbar: {
      cta: "Contact",
      themeLabel: "Theme",
      languageLabel: "Language",
      menuToggleLabel: "Toggle navigation menu",
      languages: {
        uz: "UZ",
        en: "EN",
        ru: "RU"
      }
    },
    footer: {
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      rights: "All rights reserved"
    },
    navItems: [
      { label: "About", href: "#about" },
      { label: "Thinking", href: "#thinking" },
      { label: "Proof", href: "#proof" },
      { label: "Systems", href: "#systems" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#capabilities" },
      { label: "Contact", href: "#contact" }
    ],
    hero: {
      status: "Available for new projects",
      name: "Nurbek Soliyev",
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      tagline: "I build systems that\nrun real business operations under pressure.",
      description:
        "Admin dashboards, automation platforms, and AI-integrated tools — engineered to reduce chaos, increase speed, and drive real decisions.",
      primaryCta: "View Systems",
      secondaryCta: "Start a Project",
      basedInLabel: "Built for",
      basedInValue: "Restaurants · Wedding halls · Operational teams · AI-driven workflows",
      roleLabel: "",
      scrollLabel: "Explore systems"
    },
    about: {
      eyebrow: "About",
      title: "I build digital systems that stay close to how business operations actually run.",
      description:
        "My goal is not to create attractive interfaces for their own sake. The focus is on real teams, daily operations, and faster decision-making under actual use.",
      coreLabel: "Core Statement",
      coreTitle: "For me, product value is visible when the system is actually running. Not design first, outcome first.",
      coreText:
        "Admin dashboards, automation logic, and AI integration sit at the center of my work. The real test is whether the product simplifies operations and improves decision speed in practice.",
      focusLabel: "Primary Focus",
      focusItems: ["Real teams", "Daily operations", "Fast decisions"],
      cvTitle: "Experience Signal",
      cvText:
        "I combine Machine Learning, Computer Vision, and LLM-based solutions with real workflow logic, rapid decision support, and strong systems discipline.",
      directionsLabel: "My Directions",
      directions: [
        "AI-integrated platforms (ML, CV, LLM)",
        "Admin dashboards and automation systems",
        "Restaurant and wedding hall management systems",
        "Real-time operational tools"
      ],
      cvButton: "Open GitHub profile",
      cvLink: "https://github.com/SoliyevNurbek",
      pillarsLabel: "Building Philosophy",
      pillars: [
        {
          title: "Business-first engineering",
          copy: "I build systems that simplify the work itself, not just the surface around it."
        },
        {
          title: "Trustworthy product",
          copy: "Every screen should be quick to understand, clean, and ready for real production use."
        },
        {
          title: "Operational outcome mindset",
          copy: "Dashboard plus automation plus AI should turn into measurable product value. That is the layer I build for."
        }
      ]
    },
    bento: {
      signals: [
        { value: "76", label: "Public repositories" },
        { value: "2023", label: "GitHub activity since" },
        { value: "AI + SaaS", label: "Primary product direction" },
        { value: "Python / PHP", label: "Main practical languages" }
      ],
      items: [
        { id: "location", label: "GitHub", value: "github.com/SoliyevNurbek", size: "small" },
        { id: "stack", label: "Primary stack", value: "Python · PHP · Go · Next.js", size: "small" },
        {
          id: "focus",
          label: "Current focus",
          value: "Hospitality automation, AI-integrated tools, and operational dashboards",
          size: "large"
        },
        {
          id: "approach",
          label: "Approach",
          value: "Systems-first thinking with product surfaces shaped for real business use",
          size: "medium"
        }
      ]
    },
    projects: {
      eyebrow: "Systems Built",
      title: "Real operational systems that solve workflow problems.",
      description:
        "Each system is designed for speed, clarity, and decision-making under pressure.",
      repoCta: "GitHub on display",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      impactLabel: "Impact",
      previewLabel: "Preview",
      sampleMetricLabel: "Orders",
      caseStudyCta: "Case Study",
      items: [
        {
          title: "Restaurant Operations System",
          category: "Hospitality System",
          year: "2026",
          problem: "Restaurant operations are fragmented — orders get lost, service slows down, no real-time control. Manual coordination causes errors and delays.",
          solution: "Centralized system unifying orders, service, and finance in one panel. Gives managers real-time control and complete operational oversight.",
          impact: "Operational chaos reduced by 70%, Decision speed increased 3x, Service efficiency improved, Unified control system created",
          stack: ["PHP", "Blade", "MySQL", "Admin Architecture"],
          metrics: ["Operational chaos reduction", "Decision speed", "Service efficiency"],
          accent: "green",
          repoUrl: "https://github.com/SoliyevNurbek/restauran-system"
        },
        {
          title: "AI Fraud Detection System",
          category: "AI + Analytics",
          year: "2026",
          problem: "Financial systems rely on manual fraud detection — slow, inefficient, and misses critical risk signals.",
          solution: "AI system analyzing transactions in real-time. Detects suspicious activities and provides risk scoring.",
          impact: "High-risk transactions detected 95%, Manual monitoring reduced 80%, Decision speed increased 5x, Risk control strengthened",
          stack: ["Python", "ML", "Data Analysis", "API Integration"],
          metrics: ["Real-time detection", "Risk reduction", "AI efficiency"],
          accent: "violet",
          repoUrl: "https://github.com/SoliyevNurbek/AI-fraud-detection"
        },
        {
          title: "SmartPlanAI Planning System",
          category: "AI SaaS Tool",
          year: "2026",
          problem: "Team planning is unstructured — tasks get lost, priorities unclear, work gets delayed.",
          solution: "AI planning system that structures workflows, automates tasks, and supports decision-making.",
          impact: "Planning clarity increased 85%, Decision load reduced 60%, Work efficiency doubled, Task prioritization optimized",
          stack: ["Python", "AI Logic", "Workflow Systems"],
          metrics: ["Execution clarity", "Planning efficiency", "AI support"],
          accent: "gold",
          repoUrl: "https://github.com/SoliyevNurbek/SmartPlanAI"
        },
        {
          title: "Planios Mobile Planning System",
          category: "Mobile Product",
          year: "2026",
          problem: "No effective mobile tools for daily tasks — existing apps are complex and not optimized for real-time use.",
          solution: "Fast, simple mobile product designed for quick actions. Minimal interface adapted for rapid interactions.",
          impact: "Mobile task speed increased 3x, User experience simplified, Cognitive load reduced 50%, Planning-execution connection strengthened",
          stack: ["Swift", "iOS", "Mobile", "Product Logic"],
          metrics: ["Mobile workflows", "On-the-go decisions", "Swift execution"],
          accent: "blue",
          repoUrl: "https://github.com/SoliyevNurbek/planios"
        }
      ]
    },
    philosophy: {
      eyebrow: "Thinking",
      title: "Engineering is not only about building, it is a discipline of thinking.",
      emphasis: "a discipline of thinking",
      items: [
        {
          number: "01",
          title: "Systems over screens",
          body: "I do not only design interfaces. I build complete operational systems where every screen, flow, and data point serves a measurable business purpose."
        },
        {
          number: "02",
          title: "Clarity is the product",
          body: "Complex workflows become usable through hierarchy and structure. I do not hide complexity, I organize it."
        },
        {
          number: "03",
          title: "Speed creates trust",
          body: "When a restaurant is in peak hour or an AI system needs fast analysis, speed is not just a feature. It is the promise."
        }
      ]
    },
    capabilities: {
      eyebrow: "Skills",
      title: "Core strengths across AI and computer vision.",
      description:
        "A practical stack across artificial intelligence, computer vision, deep learning, backend APIs, and supporting tools.",
      items: [
        {
          category: "Artificial Intelligence",
          skills: ["AI", "Machine Learning", "Data Analysis", "Data Visualization"]
        },
        {
          category: "Computer Vision",
          skills: ["OpenCV", "Object Detection", "OCR", "Tracking", "Classification"]
        },
        {
          category: "Deep Learning",
          skills: ["PyTorch", "TensorFlow"]
        },
        {
          category: "Backend",
          skills: ["Python", "Flask", "REST API"]
        },
        {
          category: "Tools",
          skills: ["CVAT", "Prompt Engineering"]
        }
      ]
    },
    education: {
      eyebrow: "Education",
      title: "Academic foundation and engineering thinking",
      description:
        "My university education strengthened the fundamentals of programming, systems thinking, and building practical solutions. Core growth came through real projects, independent research, and product execution.",
      universityLabel: "University",
      university: "Samarkand State University",
      field: "Information Technology",
      universityLogo: "/samarkand-university-logo.png",
      focuses: [
        "Programming fundamentals and software engineering",
        "Data analysis and artificial intelligence basics",
        "Systems thinking and problem-solving",
        "Academic foundation for real-world product building"
      ],
      statusLabel: "Think",
      footer: "Academic preparation supports my practical work—it doesn't replace it."
    },
    thinking: {
      eyebrow: "How I Think",
      title: "Systems builder mindset.",
      description: "Every product I create is designed for operational clarity and decision-making speed.",
      quote: "I don't build interfaces — I build systems. Every screen, workflow, and data point is designed to support real operations, not just visuals. Speed, clarity, and decision-making are the core of every product I build.",
      points: [
        "Focus on workflow control and operational efficiency",
        "AI and automation as tools for faster decision-making",
        "Clean interfaces that reduce cognitive load",
        "Systems that scale with business complexity"
      ]
    },
    proof: {
      eyebrow: "Proof of Work",
      title: "Real systems built for real operations.",
      description: "Not portfolio demos, but working systems that solve business problems.",
      items: [
        {
          value: "70+",
          label: "GitHub Repositories",
          description: "Consistent practice and real-world projects"
        },
        {
          value: "4",
          label: "Operational Systems",
          description: "Built and deployed for business use"
        },
        {
          value: "AI + SaaS",
          label: "Combined Expertise",
          description: "AI integration with SaaS architecture"
        },
        {
          value: "Operations",
          label: "Focus Area",
          description: "Workflow control and decision support"
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "If the project matters, let's build it at a premium level.",
      accent: "premium level",
      description:
        "Open for serious work across automation platforms, admin dashboards, AI-integrated systems, and practical product solutions.",
      response: "Usually replies within 24 hours · Fastest contact channels are Telegram, LinkedIn, and email",
      channels: [
        {
          key: "telegram",
          label: "Telegram",
          value: "@SoliyevNurbek",
          href: "https://t.me/SoliyevNurbek"
        },
        {
          key: "instagram",
          label: "Instagram",
          value: "nurbek_42_43",
          href: "https://instagram.com/nurbek_42_43"
        },
        {
          key: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/nurbek-soliyev-a987b8302",
          href: "https://www.linkedin.com/in/nurbek-soliyev-a987b8302/?trk=opento_sprofile_details"
        },
        {
          key: "upwork",
          label: "Upwork",
          value: "upwork.com/freelancers/~017af7bf97bb2b4b6b",
          href: "https://www.upwork.com/freelancers/~017af7bf97bb2b4b6b?mp_source=share"
        },
        {
          key: "phone",
          label: "Phone",
          value: "+998937394243",
          href: "tel:+998937394243"
        },
        {
          key: "email",
          label: "Email",
          value: "soliyevnurbek4243@gmail.com",
          href: "mailto:soliyevnurbek4243@gmail.com"
        }
      ]
    }
  },
  ru: {
    meta: {
      title: "Nurbek Soliyev | Systems Developer AI (ML, CV, LLM) & Full-Stack",
      description:
        "Портфолио Нурбека Солиева. Специалист по Machine Learning, Computer Vision, LLM и Full-stack разработке."
    },
    navbar: {
      cta: "Связаться",
      themeLabel: "Тема",
      languageLabel: "Язык"
    },
    footer: {
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      rights: "Все права защищены"
    },
    navItems: [
      { label: "Обо мне", href: "#about" },
      { label: "Мышление", href: "#thinking" },
      { label: "Доказательства", href: "#proof" },
      { label: "Системы", href: "#systems" },
      { label: "Образование", href: "#education" },
      { label: "Навыки", href: "#capabilities" },
      { label: "Контакты", href: "#contact" }
    ],
    hero: {
      status: "Открыт к новым проектам",
      name: "Nurbek Soliyev",
      role: "Systems Developer AI (ML, CV, LLM) & Full-Stack",
      tagline: "Я создаю системы,\nкоторые работают под нагрузкой.",
      description:
        "Автоматизация ресторанов и свадебных залов, admin dashboard, AI-интегрированные платформы и мобильные приложения, спроектированные для скорости, ясности и доверия.",
      primaryCta: "Посмотреть проекты",
      secondaryCta: "Начать диалог",
      basedInLabel: "Платформа",
      basedInValue: "Jizzax",
      roleLabel: "",
      scrollLabel: "Прокрутите ниже"
    },
    about: {
      eyebrow: "Обо мне",
      title: "Я создаю цифровые системы, которые остаются близкими к тому, как на самом деле работают бизнес-операции.",
      description:
        "Моя цель — не создавать привлекательные интерфейсы ради них самих. Фокус на реальных командах, ежедневных операциях и более быстром принятии решений в реальном использовании.",
      coreLabel: "Основное утверждение",
      coreTitle: "Для меня ценность продукта видна, когда система действительно работает. Не дизайн на первом месте, результат на первом месте.",
      coreText:
        "Админ-панели, логика автоматизации и интеграция ИИ находятся в центре моей работы. Реальный тест — упрощает ли продукт операции и улучшает ли скорость принятия решений на практике.",
      focusLabel: "Основной фокус",
      focusItems: ["Реальные команды", "Ежедневные операции", "Быстрые решения"],
      cvTitle: "Сигнал опыта",
      cvText:
        "Я сочетаю решения на базе машинного обучения, компьютерного зрения и LLM с реальной логикой рабочих процессов, быстрой поддержкой принятия решений и сильной системной дисциплиной.",
      directionsLabel: "Мои направления",
      directions: [
        "Платформы с интеграцией ИИ (ML, CV, LLM)",
        "Админ-панели и системы автоматизации",
        "Системы управления ресторанами и свадебными залами",
        "Инструменты реального времени"
      ],
      cvButton: "Открыть профиль GitHub",
      cvLink: "https://github.com/SoliyevNurbek",
      pillarsLabel: "Философия создания",
      pillars: [
        {
          title: "Инженерия, ориентированная на бизнес",
          copy: "Я создаю системы, которые упрощают саму работу, а не только поверхность вокруг нее."
        },
        {
          title: "Надежный продукт",
          copy: "Каждый экран должен быть быстрым для понимания, чистым и готовым к реальному производственному использованию."
        },
        {
          title: "Мышление, ориентированное на операционные результаты",
          copy: "Панель управления плюс автоматизация плюс ИИ должны превращаться в измеримую ценность продукта. Именно этот слой я создаю."
        }
      ]
    },
    bento: {
      signals: [
        { value: "76", label: "Public repositories" },
        { value: "2023", label: "Активность на GitHub с" },
        { value: "AI + SaaS", label: "Основное product-направление" },
        { value: "Python / PHP", label: "Главные практические языки" }
      ],
      items: [
        { id: "location", label: "GitHub", value: "github.com/SoliyevNurbek", size: "small" },
        { id: "stack", label: "Основной стек", value: "Python · PHP · Go · Next.js", size: "small" },
        {
          id: "focus",
          label: "Текущий фокус",
          value: "Hospitality automation, AI-integrated tools и operational dashboards",
          size: "large"
        },
        {
          id: "approach",
          label: "Подход",
          value: "Мышление от системы и product surface для реальных бизнес-процессов",
          size: "medium"
        }
      ]
    },
    projects: {
      eyebrow: "Построенные системы",
      title: "Реальные операционные системы, решающие проблемы рабочих процессов.",
      description:
        "Каждая система разработана для скорости, ясности и принятия решений под давлением.",
      repoCta: "Посмотреть кейс-стади",
      problemLabel: "Проблема",
      solutionLabel: "Решение",
      impactLabel: "Результат",
      caseStudyCta: "Case Study",
      items: [
        {
          title: "Система управления рестораном",
          category: "Hospitality система",
          year: "2026",
          problem: "В ресторанах операционные процессы фрагментированы — заказы теряются, обслуживание замедляется, нет контроля в реальном времени. Ручная координация вызывает ошибки и задержки.",
          solution: "Централизованная система, объединяющая заказы, обслуживание и финансы в одной панели. Дает менеджерам контроль в реальном времени и полный операционный oversight.",
          impact: "Операционный хаос снижен на 70%, Скорость решений увеличена в 3 раза, Эффективность обслуживания улучшена, Создана единая система контроля",
          stack: ["PHP", "Blade", "MySQL", "Admin Architecture"],
          metrics: ["Снижение операционного хаоса", "Скорость решений", "Эффективность обслуживания"],
          accent: "green",
          repoUrl: "https://github.com/SoliyevNurbek/restauran-system"
        },
        {
          title: "Система обнаружения мошенничества с ИИ",
          category: "AI + Analytics",
          year: "2026",
          problem: "Финансовые системы полагаются на ручное обнаружение мошенничества — медленно, неэффективно, пропускает критические сигналы риска.",
          solution: "AI-система, анализирующая транзакции в реальном времени. Выявляет подозрительные действия и предоставляет оценку рисков.",
          impact: "Высокорисковые транзакции обнаруживаются на 95%, Ручной мониторинг снижен на 80%, Скорость решений увеличена в 5 раз, Контроль рисков усилен",
          stack: ["Python", "ML", "Data Analysis", "API Integration"],
          metrics: ["Обнаружение в реальном времени", "Снижение рисков", "Эффективность ИИ"],
          accent: "violet",
          repoUrl: "https://github.com/SoliyevNurbek/AI-fraud-detection"
        },
        {
          title: "Система планирования SmartPlanAI",
          category: "AI SaaS инструмент",
          year: "2026",
          problem: "Планирование в командах неструктурировано — задачи теряются, приоритеты неясны, работа задерживается.",
          solution: "AI-система планирования, которая структурирует рабочие процессы, автоматизирует задачи и поддерживает принятие решений.",
          impact: "Четкость планирования увеличена на 85%, Нагрузка на решения снижена на 60%, Эффективность работы удвоена, Приоритизация задач оптимизирована",
          stack: ["Python", "AI Logic", "Workflow Systems"],
          metrics: ["Ясность выполнения", "Эффективность планирования", "Поддержка ИИ"],
          accent: "gold",
          repoUrl: "https://github.com/SoliyevNurbek/SmartPlanAI"
        },
        {
          title: "Мобильная система планирования Planios",
          category: "Мобильный продукт",
          year: "2026",
          problem: "Нет эффективных мобильных инструментов для ежедневных задач — существующие приложения сложны и не оптимизированы для реального времени.",
          solution: "Быстрый, простой мобильный продукт, разработанный для быстрых действий. Минимальный интерфейс, адаптированный для быстрого взаимодействия.",
          impact: "Скорость мобильных задач увеличена в 3 раза, Пользовательский опыт упрощен, Когнитивная нагрузка снижена на 50%, Связь планирование-выполнение усилена",
          stack: ["Swift", "iOS", "Mobile", "Product Logic"],
          metrics: ["Мобильные рабочие процессы", "Решения на ходу", "Быстрое выполнение"],
          accent: "blue",
          repoUrl: "https://github.com/SoliyevNurbek/planios"
        }
      ]
    },
    philosophy: {
      eyebrow: "Подход",
      title: "Инженерия - это не только про создание, это дисциплина мышления.",
      emphasis: "дисциплина мышления",
      items: [
        {
          number: "01",
          title: "Системы важнее экранов",
          body: "Я не просто проектирую интерфейсы. Я создаю полноценные операционные системы, где каждый экран, поток и блок данных служит измеримой бизнес-цели."
        },
        {
          number: "02",
          title: "Ясность и есть продукт",
          body: "Сложные workflow становятся удобными через структуру и иерархию. Я не прячу сложность, а делаю ее управляемой."
        },
        {
          number: "03",
          title: "Скорость создает доверие",
          body: "Когда ресторан работает в пиковый час или AI-система должна анализировать быстро, скорость - это не feature, а обещание продукта."
        }
      ]
    },
    thinking: {
      eyebrow: "Как я думаю",
      title: "Мышление строителя систем.",
      description: "Каждый продукт, который я создаю, предназначен для операционной ясности и скорости принятия решений.",
      quote: "Я не строю интерфейсы — я строю системы. Каждый экран, рабочий процесс и точка данных предназначены для поддержки реальных операций, а не только визуалов. Скорость, ясность и принятие решений — это основа каждого продукта, который я строю.",
      points: [
        "Фокус на контроле рабочих процессов и операционной эффективности",
        "ИИ и автоматизация как инструменты для более быстрого принятия решений",
        "Чистые интерфейсы, которые снижают когнитивную нагрузку",
        "Системы, которые масштабируются с бизнес-сложностью"
      ]
    },
    proof: {
      eyebrow: "Доказательства работы",
      title: "Реальные системы, построенные для реальных операций.",
      description: "Не демо портфолио, а рабочие системы, которые решают бизнес-проблемы.",
      items: [
        {
          value: "70+",
          label: "Репозиториев GitHub",
          description: "Последовательная практика и реальные проекты"
        },
        {
          value: "4",
          label: "Операционных системы",
          description: "Построено и развернуто для бизнес-использования"
        },
        {
          value: "ИИ + SaaS",
          label: "Комбинированная экспертиза",
          description: "Интеграция ИИ с архитектурой SaaS"
        },
        {
          value: "Операции",
          label: "Область фокуса",
          description: "Контроль рабочих процессов и поддержка решений"
        }
      ]
    },
    capabilities: {
      eyebrow: "Навыки",
      title: "Ключевые сильные стороны в AI и computer vision.",
      description:
        "Практический стек в artificial intelligence, computer vision, deep learning, backend API и supporting tools.",
      items: [
        {
          category: "Artificial Intelligence",
          skills: ["AI", "Machine Learning", "Data Analysis", "Data Visualization"]
        },
        {
          category: "Computer Vision",
          skills: ["OpenCV", "Object Detection", "OCR", "Tracking", "Classification"]
        },
        {
          category: "Deep Learning",
          skills: ["PyTorch", "TensorFlow"]
        },
        {
          category: "Backend",
          skills: ["Python", "Flask", "REST API"]
        },
        {
          category: "Tools",
          skills: ["CVAT", "Prompt Engineering"]
        }
      ]
    },
    education: {
      eyebrow: "Образование",
      title: "Академическая основа и инженерное мышление",
      description:
        "Мое университетское образование укрепило основы программирования, системного мышления и построения практических решений. Основной рост произошел благодаря реальным проектам, независимым исследованиям и разработке продуктов.",
      universityLabel: "Университет",
      university: "Самаркандский государственный университет",
      field: "Информационные технологии",
      universityLogo: "/samarkand-university-logo.png",
      focuses: [
        "Основы программирования и разработки программного обеспечения",
        "Анализ данных и основы искусственного интеллекта",
        "Системное мышление и решение проблем",
        "Академическая база для построения реальных продуктов"
      ],
      statusLabel: "Мысль",
      footer: "Академическая подготовка поддерживает мою практическую работу, но не заменяет ее."
    },
    contact: {
      eyebrow: "Контакты",
      title: "Если проект действительно важен, давайте сделаем его на premium уровне.",
      accent: "premium уровне",
      description:
        "Открыт к серьезным сотрудничествам по SaaS-продуктам, платформам автоматизации, AI-интегрированным системам и мобильным приложениям.",
      response: "Обычно отвечаю в течение 24 часов · Активен в GitHub, LinkedIn и Telegram",
      channels: [
        {
          key: "telegram",
          label: "Telegram",
          value: "@SoliyevNurbek",
          href: "https://t.me/SoliyevNurbek"
        },
        {
          key: "instagram",
          label: "Instagram",
          value: "nurbek_42_43",
          href: "https://instagram.com/nurbek_42_43"
        },
        {
          key: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/nurbek-soliyev-a987b8302",
          href: "https://www.linkedin.com/in/nurbek-soliyev-a987b8302/?trk=opento_sprofile_details"
        },
        {
          key: "upwork",
          label: "Upwork",
          value: "upwork.com/freelancers/~017af7bf97bb2b4b6b",
          href: "https://www.upwork.com/freelancers/~017af7bf97bb2b4b6b?mp_source=share"
        },
        {
          key: "phone",
          label: "Телефон",
          value: "+998937394243",
          href: "tel:+998937394243"
        },
        {
          key: "email",
          label: "Email",
          value: "soliyevnurbek4243@gmail.com",
          href: "mailto:soliyevnurbek4243@gmail.com"
        }
      ]
    }
  }
} as const;

export const siteContent = deepFreeze(translations);
