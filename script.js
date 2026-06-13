const translations = {
  en: {
    navHome: "Home",
    navAbout: "About us",
    navCourses: "Courses",
    navExams: "Exams",
    navGallery: "Gallery",
    navContact: "Contact",
    heroLine1: "International",
    heroLine2: "Learning Center",
    heroCity: "Lezhë",
    heroSub: "Learn today. Lead tomorrow.",
    heroText: "Quality education, international standards and real opportunities for your future.",
    explore: "Explore Courses",
    contactUs: "Contact Us",
    students: "Students",
    studentsText: "Trusted by hundreds of students every year.",
    years: "Years Experience",
    yearsText: "Delivering quality education since 2009.",
    languages: "Languages",
    languagesText: "Learn the world's top languages with us.",
    success: "Exam Success Rate",
    successText: "High success rate in international exams and certifications.",
    coursesTitle: "Our Courses",
    englishTitle: "English Language",
    englishText: "Improve your speaking, listening, reading and writing skills.",
    germanTitle: "German Language",
    germanText: "Learn German step by step with a communicative approach.",
    italianTitle: "Italian Language",
    italianText: "Discover the beauty of Italian language and culture.",
    frenchTitle: "French Language",
    frenchText: "Build confidence and fluency in French with our classes.",
    computerTitle: "Computer Courses",
    computerText: "Practical computer skills for school, work and everyday life.",
    ieltsTitle: "IELTS / Cambridge Preparation",
    ieltsText: "Prepare for IELTS, Cambridge and other international exams.",
    ieltsFooter: "IELTS / Cambridge Prep",
    learnMore: "Learn More",
    viewCourses: "View All Courses",
    hideCourses: "Hide Courses",
    manualCourseTitle: "Add Course Title",
    manualCourseText: "Add your course description here when you are ready.",
    examsTitle: "International Exams",
    examsText: "We prepare you for success in the world's most recognized exams and certifications.",
    ieltsPrep: "IELTS Preparation",
    cambridgePrep: "Cambridge Exams",
    toeflPrep: "TOEFL Preparation",
    certificates: "Certificates",
    certText: "Language Certifications",
    galleryTitle: "Gallery",
    morePhotos: "View More Photos",
    hidePhotos: "Hide Photos",
    manualPhoto: "Add Photo",
    contactTitle: "Contact Us",
    address: "Sheshi Gjergj Kastrioti,<br>Lezhë, Albania",
    emailLabel: "Email",
    phoneLabel: "Phone Number",
    instagramLabel: "Instagram",
    name: "Your Name",
    email: "Email Address",
    subject: "Subject",
    message: "Your Message",
    send: "Send Message",
    footerTag: "Empowering minds.<br>Building futures.",
    quickLinks: "Quick Links"
  },
  sq: {
    navHome: "Kreu",
    navAbout: "Rreth Nesh",
    navCourses: "Kurset",
    navExams: "Provimet",
    navGallery: "Galeria",
    navContact: "Kontakti",

    heroLine1: "Qendra",
    heroLine2: "Ndërkombëtare e",
    heroCity: "Mësimit Lezhë",

    heroSub: "Mëso sot. Udhëhiq nesër.",
    heroText: "Arsim cilësor, standarde ndërkombëtare dhe mundësi reale për të ardhmen tuaj.",

    explore: "Shiko Kurset",
    contactUs: "Na Kontaktoni",

    students: "Studentë",
    studentsText: "Të besuar nga qindra studentë çdo vit.",

    years: "Vite Eksperiencë",
    yearsText: "Duke ofruar arsim cilësor që nga viti 2009.",

    languages: "Gjuhë",
    languagesText: "Mësoni gjuhët më të rëndësishme të botës me ne.",

    success: "Norma e Suksesit",
    successText: "Rezultate të larta në provimet dhe certifikimet ndërkombëtare.",

    coursesTitle: "Kurset Tona",

    englishTitle: "Gjuha Angleze",
    englishText: "Përmirësoni aftësitë tuaja në të folur, dëgjim, lexim dhe shkrim.",

    germanTitle: "Gjuha Gjermane",
    germanText: "Mësoni gjermanisht hap pas hapi me një qasje bashkëkohore.",

    italianTitle: "Gjuha Italiane",
    italianText: "Zbuloni bukurinë e gjuhës dhe kulturës italiane.",

    frenchTitle: "Gjuha Franceze",
    frenchText: "Fitoni siguri dhe rrjedhshmëri në gjuhën frënge.",

    computerTitle: "Kurse Kompjuteri",
    computerText: "Aftësi praktike kompjuterike për shkollë, punë dhe jetën e përditshme.",

    ieltsTitle: "Përgatitje IELTS / Cambridge",
    ieltsText: "Përgatituni për IELTS, Cambridge dhe provime të tjera ndërkombëtare.",

    learnMore: "Mëso Më Shumë",

    viewCourses: "Shiko Të Gjitha Kurset",
    hideCourses: "Fshih Kurset",

    manualCourseTitle: "Shto Titullin e Kursit",
    manualCourseText: "Shtoni përshkrimin e kursit këtu kur të jeni gati.",

    examsTitle: "Provime Ndërkombëtare",
    examsText: "Ju përgatisim për sukses në provimet dhe certifikimet më të njohura në botë.",

    ieltsPrep: "Përgatitje IELTS",
    cambridgePrep: "Provime Cambridge",
    toeflPrep: "Përgatitje TOEFL",

    certificates: "Certifikata",
    certText: "Certifikime Gjuhësore",

    galleryTitle: "Galeria",
    morePhotos: "Shiko Më Shumë Foto",
    hidePhotos: "Fshih Fotografitë",
    manualPhoto: "Shto Foto",

    contactTitle: "Na Kontaktoni",

    emailLabel: "Email",
    phoneLabel: "Numri i Telefonit",
    instagramLabel: "Instagram",

    address: "Sheshi Gjergj Kastrioti, Lezhë, Shqipëri",

    footerTag: "Fuqizojmë mendjet.\nNdërtojmë të ardhmen.",

    quickLinks: "Lidhje të Shpejta",

    ieltsFooter: "Përgatitje IELTS / Cambridge"
  }
};

const toggle = document.getElementById("languageToggle");
let currentLanguage = "en";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  toggle.classList.toggle("sq", language === "sq");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  toggle.querySelectorAll(".lang-option").forEach((option) => {
    option.classList.toggle("active", option.dataset.lang === language);
  });

  document.querySelectorAll(".dropdown-toggle").forEach((button) => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const key = expanded ? button.dataset.lessKey : button.dataset.moreKey;
    button.innerHTML = translations[language][key];
  });
}

toggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "sq" : "en");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

document.querySelectorAll(".dropdown-toggle").forEach((button) => {
  const panel = document.getElementById(button.dataset.toggle);
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    panel.setAttribute("aria-hidden", String(!isOpen));
    button.setAttribute("aria-expanded", String(isOpen));
    const key = isOpen ? button.dataset.lessKey : button.dataset.moreKey;
    button.innerHTML = translations[currentLanguage][key];
  });
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.setProperty("--delay", `${Math.min(index * 65, 720)}ms`);
    requestAnimationFrame(() => element.classList.add("in-view"));
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}