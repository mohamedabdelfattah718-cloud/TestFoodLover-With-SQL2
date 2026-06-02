const translations = {
    ar: {
        "nav-home": "الرئيسية",
        "nav-about": "من نحن",
        "nav-offers": "العروض الخاصة",
        "nav-menu": "قائمة الطعام",
        "nav-gallery": "المعرض",
        "nav-reviews": "آراء عملائنا",
        "nav-scientists": "طلبات العلماء",
        "nav-booking": "حجز طاولة",
        "hero-subtitle": "أهلاً بكم في مطعم Food Lover الفاخر",
        "hero-title-main": "عشق المأكولات الفاخرة ",
        "hero-title-span": "في كل طبق",
        "hero-desc": "نقدم لكم تشكيلة ساحرة من الأطباق المحضرة بأجود المكونات الطازجة والتوابل النادرة لتستمتعوا بتجربة مذاق فريدة تحفر في الذاكرة.",
        "btn-book": "احجز طاولتك الآن",
        "btn-menu": "اكتشف قائمتنا"
    },
    en: {
        "nav-home": "Home",
        "nav-about": "About Us",
        "nav-offers": "Special Offers",
        "nav-menu": "Menu",
        "nav-gallery": "Gallery",
        "nav-reviews": "Reviews",
        "nav-scientists": "Scientists' Requests",
        "nav-booking": "Book a Table",
        "hero-subtitle": "Welcome to the luxurious Food Lover Restaurant",
        "hero-title-main": "Passion for Fine Dining ",
        "hero-title-span": "in Every Dish",
        "hero-desc": "We offer you a magical selection of dishes prepared with the finest fresh ingredients and rare spices to enjoy a unique taste experience etched in memory.",
        "btn-book": "Book Your Table Now",
        "btn-menu": "Discover Our Menu"
    }
};

function applyTranslations(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
        langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
    }
}
