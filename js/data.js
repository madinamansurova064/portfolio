/* Sayt matnlari, koʻnikmalar va loyihalar shu faylda saqlanadi.
   Matnni oʻzgartirmoqchi boʻlsangiz — shu yerni tahrirlang. */

const I18N = {
  uz: {
    skip: "Asosiy mazmunga oʻtish",
    nav_about: "Men haqimda", nav_skills: "Koʻnikmalar", nav_services: "Xizmatlar", nav_works: "Loyihalar", nav_contact: "Aloqa",
    hero_hi: "Salom, men",
    roles: ["Dasturchi.", "Grafik dizayner.", "AI loyihalar muallifi.", "Ikkalasi ham 😉"],
    hero_p: "Kodni ham, ranglarni ham yaxshi koʻraman. Web-saytlar va AI loyihalar yarataman, ularga oʻz yuzini beraman.",
    cta_works: "Loyihalarni koʻr", cta_contact: "Gaplashamiz",
    tag_design: "Dizayner", tag_code: "Dasturchi",
    drag_hint: "Stikerlarni surib koʻr ✨",
    about_title: "Men haqimda",
    about_p1: "Men Madinaxon — dasturchi va grafik dizayner. Menga gʻoya paydo boʻlgan lahza yoqadi: qogʻozda eskiz, ekranda dizayn, oxirida esa ishlaydigan mahsulot — sayt yoki Telegram bot.",
    about_p2: "Dizaynni kod bilan, kodni dizayn bilan tekshiraman. Shuning uchun loyihalarim chiroyli ham, qulay ham boʻladi.",
    skills_title: "Koʻnikmalar",
    tab_design: "Dizayn", tab_code: "Kod",
    skill_level: "Daraja: {n}/5",
    skill_toggle: "Qatlamni koʻrsatish yoki yashirish",
    services_title: "Xizmatlar",
    services_note: "Gʻoyadan tayyor mahsulotgacha — dizayn va kod bir qoʻlda.",
    s1_t: "Brend uslubi", s1_d: "Logotip, ranglar va shriftlar tizimi — brendingiz uchun yaxlit qiyofa.",
    s2_t: "Landing sahifa", s2_d: "Dizayndan tayyor saytgacha: HTML, CSS va JavaScript.",
    s3_t: "Mobil ilova dizayni", s3_d: "Ekranlar, tugmalar va foydalanuvchi yoʻli — sodda va tushunarli.",
    works_title: "Loyihalar",
    works_note: "Tanlangan ishlar — veb va sunʼiy intellekt.",
    featured: "Tanlangan loyiha",
    link_live: "Jonli koʻrish", link_bot: "Telegram bot", link_code: "Kod",
    more_t: "Yana loyihalar", more_d: "Barcha tajriba va yangi ishlar GitHub profilimda.",
    more_link: "GitHub’ni ochish",
    contact_title: "Keling, birga yarataylik",
    contact_p: "Loyiha yoki gʻoyang bormi? Email yozing — birga qanday qilishni topamiz.",
    contact_github: "GitHub profilim",
    menu_label: "Menyu", theme_label: "Mavzuni almashtirish", lang_label: "Til",
    footer: "Sevgi bilan yaratilgan 💙", footer_code: "Sayt kodi GitHub’da"
  },
  en: {
    skip: "Skip to content",
    nav_about: "About", nav_skills: "Skills", nav_services: "Services", nav_works: "Projects", nav_contact: "Contact",
    hero_hi: "Hi, I’m",
    roles: ["A developer.", "A graphic designer.", "An AI project maker.", "Both, actually 😉"],
    hero_p: "I love code and colour equally. I build websites and AI projects, and give them a face of their own.",
    cta_works: "See my work", cta_contact: "Let’s talk",
    tag_design: "Designer", tag_code: "Developer",
    drag_hint: "Try dragging the stickers ✨",
    about_title: "About me",
    about_p1: "I’m Madinakhon, a developer and graphic designer. I love the moment an idea shows up: a sketch on paper, a design on screen, and finally a product that works — a website or a Telegram bot.",
    about_p2: "I check design with code and code with design, so my projects turn out both beautiful and easy to use.",
    skills_title: "Skills",
    tab_design: "Design", tab_code: "Code",
    skill_level: "Level: {n}/5",
    skill_toggle: "Show or hide layer",
    services_title: "Services",
    services_note: "From idea to finished product — design and code in one hand.",
    s1_t: "Brand identity", s1_d: "A system of logo, colours and typefaces — one coherent face for your brand.",
    s2_t: "Landing page", s2_d: "From design to a finished site: HTML, CSS and JavaScript.",
    s3_t: "Mobile app design", s3_d: "Screens, buttons and the user’s path — simple and clear.",
    works_title: "Projects",
    works_note: "Selected work — web and artificial intelligence.",
    featured: "Featured project",
    link_live: "View live", link_bot: "Telegram bot", link_code: "Code",
    more_t: "More projects", more_d: "All my experience and new work live on my GitHub profile.",
    more_link: "Open GitHub",
    contact_title: "Let’s make something together",
    contact_p: "Got a project or an idea? Write to me and we’ll figure out how to build it.",
    contact_github: "My GitHub profile",
    menu_label: "Menu", theme_label: "Switch theme", lang_label: "Language",
    footer: "Made with love 💙", footer_code: "Site code on GitHub"
  }
};

const SKILLS = {
  design: [
    { uz: "Photoshop", en: "Photoshop", level: 5 },
    { uz: "Illustrator", en: "Illustrator", level: 4 },
    { uz: "Figma", en: "Figma", level: 5 },
    { uz: "Tipografiya", en: "Typography", level: 4 },
    { uz: "Brending", en: "Branding", level: 4 },
    { uz: "Kompozitsiya", en: "Layout", level: 4 }
  ],
  code: [
    { uz: "HTML", en: "HTML", level: 5 },
    { uz: "CSS", en: "CSS", level: 5 },
    { uz: "JavaScript", en: "JavaScript", level: 4 },
    { uz: "Moslashuvchan dizayn", en: "Responsive design", level: 5 },
    { uz: "Git", en: "Git", level: 4 },
    { uz: "Telegram botlar", en: "Telegram bots", level: 4 }
  ]
};

const PROJECTS = [
  {
    id: "dehqonai",
    featured: true,
    scene: true,
    cover: "images/dehqon-ai-cover.jpg",
    logo: "images/dehqon-ai-logo.jpg",
    tags: ["AI", "Computer Vision", "Telegram bot", "Web"],
    live: "https://dehqon-ai.vercel.app/",
    bot: "https://t.me/dehqonai_uz_bot",
    sceneText: {
      uz: {
        status: "Tashxis tayyor",
        time: "3.0 s",
        score: "97%",
        scoreLabel: "aniqlik",
        disease: "Fitofomoz (Late blight)",
        crop: "Pomidor bargi · namuna",
        advice: "Sugʻorishni 2 kunga kechiktiring"
      },
      en: {
        status: "Diagnosis ready",
        time: "3.0 s",
        score: "97%",
        scoreLabel: "accuracy",
        disease: "Late blight (Fitofomoz)",
        crop: "Tomato leaf · sample",
        advice: "Delay watering by 2 days"
      }
    },
    uz: {
      title: "DehqonAI — aqlli agro platforma",
      desc: "Sunʼiy intellekt ekin kasalliklarini 3 soniyada aniqlaydi, ob-havo va sugʻorish boʻyicha maslahat beradi. Web-platforma va Telegram bot."
    },
    en: {
      title: "DehqonAI — smart farming platform",
      desc: "AI spots crop diseases in 3 seconds and advises on weather and irrigation. A web platform plus a Telegram bot."
    }
  },
  {
    id: "portfolio",
    art: "w1",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://madinamansurova064.github.io/portfolio/",
    code: "https://github.com/madinamansurova064/portfolio",
    uz: {
      title: "Portfolio sayti",
      desc: "Shaxsiy portfolio: ikki til, yorugʻ va qorongʻi mavzu, interaktiv detallar va tashqi kutubxonasiz toza kod."
    },
    en: {
      title: "Portfolio website",
      desc: "A personal portfolio with two languages, light and dark themes, interactive details and clean dependency-free code."
    }
  }
];

const CONTACT = {
  email: "madinamansurova064@gmail.com",
  github: "https://github.com/madinamansurova064",
  site: "https://madinamansurova064.github.io/portfolio/"
};
