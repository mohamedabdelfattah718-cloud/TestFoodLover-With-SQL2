// --- DEFAULT DATA & INITIALIZATION ---
const defaultProducts = [
    {
        id: "food1",
        title: "فطور الذواقة الفاخر",
        price: 35,
        originalPrice: null,
        image: "food1.png",
        category: "breakfast",
        desc: "أومليت هش مع جبنة الماعز والزعتر البري الطازج يقدم مع خبز الساور دو المحمص وخضروات طازجة.",
        rating: 4.8,
        visible: true
    },
    {
        id: "food2",
        title: "كرواسون السلمون المدخن",
        price: 42,
        originalPrice: null,
        image: "food2.png",
        category: "breakfast",
        desc: "شطيرة كرواسون فرنسي هش محشو بقطع السلمون المدخن والجبن الكريمي الفاخر مع الشبت والجرجير.",
        rating: 4.9,
        visible: true
    },
    {
        id: "food3",
        title: "بانكيك عسل السدر والتوت",
        price: 38,
        originalPrice: 50,
        image: "food3.png",
        category: "breakfast",
        desc: "طبقات من البانكيك الذهبي الهش المغطى بالتوت البري الطازج والقشطة البلدية والمسقى بعسل السدر الطبيعي.",
        rating: 4.7,
        visible: true
    },
    {
        id: "food4",
        title: "أضلاع اللحم البقري المشوية",
        price: 95,
        originalPrice: null,
        image: "food4.png",
        category: "lunch",
        desc: "أضلاع لحم بقري فاخرة مطهية ببطء لمدة ٨ ساعات بصلصة الباربكيو المدخنة تقدم مع بطاطس مهروسة غنية بالزبدة.",
        rating: 5.0,
        visible: true
    },
    {
        id: "food5",
        title: "برجر اللحم الفاخر بالكمأ",
        price: 65,
        originalPrice: null,
        image: "food5.png",
        category: "lunch",
        desc: "شريحة من لحم بلاك أنجوس الفاخر المشوي بصلصة الكمأ (الترافل) وجبنة الغرويير السويسرية في خبز البريوش الطازج.",
        rating: 4.9,
        visible: true
    },
    {
        id: "food6",
        title: "سلطة الكينوا والدجاج المقرمش",
        price: 45,
        originalPrice: null,
        image: "food6.png",
        category: "lunch",
        desc: "مزيج غني من الكينوا العضوية والخضروات المقرمشة والدجاج الذهبي المقرمش والمسقى بصلصة الخردل والعسل الخاصة.",
        rating: 4.6,
        visible: true
    },
    {
        id: "food7",
        title: "ستيك الأنجوس بصلصة الفطر",
        price: 110,
        originalPrice: null,
        image: "food7.jpeg",
        category: "dinner",
        desc: "قطعة ستيك ريب آي من لحم الأنجوس الفاخر المشوي لدرجة الاستواء المفضلة لديكم تعلوها صلصة الفطر البري الكريمية.",
        rating: 4.9,
        visible: true
    },
    {
        id: "food8",
        title: "باستا مارينارا الروبيان",
        price: 78,
        originalPrice: null,
        image: "food8.jpeg",
        category: "dinner",
        desc: "باستا فيتوتشيني إيطالية طازجة مغمورة بصلصة الطماطم المشوية الغنية بالأعشاب والروبيان المشوي المتبل بالثوم.",
        rating: 4.8,
        visible: true
    },
    {
        id: "food9",
        title: "سلمون بصلصة الليمون والشبت",
        price: 85,
        originalPrice: null,
        image: "food9.jpeg",
        category: "dinner",
        desc: "فيليه سلمون نرويجي طازج مشوي ببراعة مع صلصة الزبدة والليمون والشبت يقدم مع الهليون المشوي والأرز البري.",
        rating: 4.7,
        visible: true
    },
    {
        id: "food10",
        title: "موس الشوكولاتة الداكنة بالذهب",
        price: 35,
        originalPrice: null,
        image: "food10.jpeg",
        category: "dessert",
        desc: "موس الشوكولاتة البلجيكية الفاخرة بقوام كريمي ناعم مغطى بورق الذهب الصالح للأكل وحبات الكرز الأحمر.",
        rating: 4.9,
        visible: true
    },
    {
        id: "food11",
        title: "تشيز كيك الفستق الحلبي",
        price: 40,
        originalPrice: null,
        image: "food11.jpeg",
        category: "dessert",
        desc: "تشيز كيك مخملي غني بنكهة زبدة الفستق الحلبي الأصيل وقاعدة البسكويت المقرمشة المزيّنة بقطع الفستق المطحون.",
        rating: 4.8,
        visible: true
    },
    {
        id: "food12",
        title: "تارت التوت المشكل المقرمش",
        price: 36,
        originalPrice: null,
        image: "food12.jpeg",
        category: "dessert",
        desc: "عجينة تارت مقرمشة ومحشوة بكريمة الباتيسير الغنية ومغطاة بجميع أنواع التوت البري والبري المحلى ببريق العسل.",
        rating: 4.7,
        visible: true
    }
];

// Note: Products reading is now handled by getProductsData() in firebase-config.js

// Global state
let currentCategory = "all";
let cart = [];

// --- CORE APP ENTRY POINT ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial renders
    renderMenuGrid();
    initCart();

    // 2. Sticky Navbar and active links observer
    window.addEventListener("scroll", handleScroll);
    initActiveNavLinksObserver();

    // 3. Category Switching Event Listeners
    initCategoryTabs();

    // 4. Cart Sidebar Event Listeners
    initCartSidebarEvents();

    // 5. Gallery Lightbox Event Listeners
    initGalleryLightbox();

    // 6. Mobile Hamburger Toggler
    initMobileNavMenu();

    // 7. Booking Form Success Modal trigger
    initBookingForm();

    // 8. Theme and Language Toggles
    initToggles();
});

// --- THEME & LANGUAGE TOGGLES ---
function initToggles() {
    // Theme
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
        const savedTheme = localStorage.getItem("foodLover_theme") || "dark";
        if (savedTheme === "light") {
            document.documentElement.classList.add("light-mode");
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
        
        themeBtn.addEventListener("click", () => {
            const isLight = document.documentElement.classList.toggle("light-mode");
            localStorage.setItem("foodLover_theme", isLight ? "light" : "dark");
            themeBtn.innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
        });
    }

    // Language
    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
        const savedLang = localStorage.getItem("foodLover_lang") || "ar";
        if (typeof applyTranslations === "function") {
            applyTranslations(savedLang);
        }
        
        langBtn.addEventListener("click", () => {
            const currentLang = document.documentElement.lang || "ar";
            const newLang = currentLang === "ar" ? "en" : "ar";
            localStorage.setItem("foodLover_lang", newLang);
            if (typeof applyTranslations === "function") {
                applyTranslations(newLang);
            }
        });
    }
}

// --- STICKY NAV & ACTIVE SECTIONS ---
function handleScroll() {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
}

function initActiveNavLinksObserver() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 200; // Offset for header trigger

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

// --- DYNAMIC MENU RENDER ---
function initCategoryTabs() {
    const tabs = document.querySelectorAll(".menu-tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const category = tab.getAttribute("data-category");
            currentCategory = category;
            
            // Fading animation on filter change
            const grid = document.getElementById("menu-items-grid");
            grid.style.opacity = "0";
            grid.style.transform = "translateY(15px)";
            grid.style.transition = "all 0.3s ease";
            
            setTimeout(() => {
                renderMenuGrid();
                grid.style.opacity = "1";
                grid.style.transform = "translateY(0)";
            }, 300);
        });
    });
}

async function renderMenuGrid() {
    const grid = document.getElementById("menu-items-grid");
    grid.innerHTML = "";
    
    const products = await getProductsData();
    
    // Filter visible items
    const filteredProducts = products.filter(p => {
        if (!p.visible) return false;
        if (currentCategory === "all") return true;
        return p.category === currentCategory;
    });

    if (filteredProducts.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">لا يوجد أطباق معروضة في هذا القسم حالياً.</div>`;
        return;
    }

    filteredProducts.forEach(product => {
        const itemCard = document.createElement("div");
        itemCard.className = "menu-item";
        itemCard.id = `product-card-${product.id}`;
        
        // Stars calculation
        let starsHtml = "";
        const ratingVal = product.rating || 5;
        const fullStars = Math.floor(ratingVal);
        const hasHalf = ratingVal % 1 >= 0.4;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHtml += `<i class="fa-solid fa-star"></i>`;
            } else if (i === fullStars + 1 && hasHalf) {
                starsHtml += `<i class="fa-solid fa-star-half-stroke"></i>`;
            } else {
                starsHtml += `<i class="fa-regular fa-star"></i>`;
            }
        }
        
        // Discount calculation
        let discountBadge = "";
        let priceSectionHtml = `<span class="menu-item-price">${product.price} ج.م</span>`;
        
        if (product.originalPrice && product.originalPrice > product.price) {
            const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            discountBadge = `<span class="menu-item-discount-badge">خصم ${pct}%</span>`;
            priceSectionHtml = `
                <span class="menu-item-price">${product.price} ج.م</span>
                <span class="menu-item-old-price">${product.originalPrice} ج.م</span>
            `;
        }

        itemCard.innerHTML = `
            <div class="menu-item-img-wrapper">
                ${discountBadge}
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${product.title}</h3>
                    <div class="menu-item-price-wrapper">
                        ${priceSectionHtml}
                    </div>
                </div>
                <p class="menu-item-desc">${product.desc}</p>
                <div class="menu-item-footer">
                    <div class="menu-item-rating">
                        ${starsHtml}
                        <span style="color: var(--text-muted); font-size: 0.8rem; margin-right: 5px;">(${ratingVal})</span>
                    </div>
                    <button class="btn-add-cart" onclick="addToCart('${product.id}')" title="إضافة للسلة">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        grid.appendChild(itemCard);
    });
}

// --- CART INTERACTIVE LOGIC ---

function initCart() {
    // Read from session or local if desired, for now keeping in-memory cart
    updateCartUI();
}

function initCartSidebarEvents() {
    const cartToggle = document.getElementById("cart-toggle-btn");
    const cartClose = document.getElementById("cart-close-btn");
    const cartBackdrop = document.getElementById("cart-backdrop");
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    
    cartToggle.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);
    
    checkoutBtn.addEventListener("click", handleCheckout);
    
    // Wire up special offers buttons
    document.addEventListener("click", (e) => {
        if (e.target && e.target.classList.contains("offer-order-btn")) {
            const btn = e.target;
            const item = {
                id: btn.getAttribute("data-id"),
                title: btn.getAttribute("data-title"),
                price: parseFloat(btn.getAttribute("data-price")),
                image: btn.getAttribute("data-img"),
                qty: 1
            };
            
            addDirectItemToCart(item);
        }
    });
}

function openCart() {
    document.getElementById("cart-sidebar").classList.add("open");
    document.getElementById("cart-backdrop").classList.add("open");
}

function closeCart() {
    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("cart-backdrop").classList.remove("open");
}

// Expose addToCart globally for inline onclick
window.addToCart = async function(id) {
    const products = await getProductsData();
    const product = products.find(p => p.id === id);
    
    if (product) {
        const cartItem = cart.find(item => item.id === id);
        
        if (cartItem) {
            cartItem.qty++;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                qty: 1
            });
        }
        
        // Trigger badge bounce animation
        animateCartBadge();
        updateCartUI();
        openCart();
    }
};

function addDirectItemToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push(item);
    }
    animateCartBadge();
    updateCartUI();
    openCart();
}

function animateCartBadge() {
    const badge = document.getElementById("cart-badge-count");
    badge.style.transform = "scale(1.4)";
    badge.style.background = "#e74c3c";
    badge.style.color = "#fff";
    
    setTimeout(() => {
        badge.style.transform = "scale(1)";
        badge.style.background = "var(--primary-gold)";
        badge.style.color = "#000";
    }, 400);
}

function updateCartUI() {
    const itemsContainer = document.getElementById("cart-items-container");
    const badgeCount = document.getElementById("cart-badge-count");
    
    let totalQty = 0;
    let subtotal = 0;
    
    itemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="cart-empty-message">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>سلة مشترياتك فارغة حالياً</p>
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">أضف أطباقك اللذيذة المفضلة من القائمة!</p>
            </div>
        `;
        badgeCount.textContent = "0";
        document.getElementById("cart-subtotal").textContent = "٠ ج.م";
        document.getElementById("cart-tax").textContent = "٠ ج.م";
        document.getElementById("cart-total-price").textContent = "٠ ج.م";
        return;
    }
    
    cart.forEach(item => {
        totalQty += item.qty;
        subtotal += item.price * item.qty;
        
        const row = document.createElement("div");
        row.className = "cart-item";
        
        row.innerHTML = `
            <img src="${item.image}" class="cart-item-img" alt="${item.title}">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <span class="cart-item-price">${item.price} ج.م</span>
            </div>
            <div class="cart-item-actions">
                <div class="cart-qty-btn" onclick="changeQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></div>
                <span style="font-weight: 700; font-size: 0.95rem; min-width: 15px; text-align: center;">${item.qty}</span>
                <div class="cart-qty-btn" onclick="changeQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></div>
                <i class="fa-regular fa-trash-can cart-item-remove" onclick="removeCartItem('${item.id}')" title="حذف الطبق"></i>
            </div>
        `;
        
        itemsContainer.appendChild(row);
    });
    
    badgeCount.textContent = totalQty;
    
    // Tax 15%
    const tax = subtotal * 0.15;
    const total = subtotal + tax;
    
    document.getElementById("cart-subtotal").textContent = `${subtotal.toFixed(0)} ج.م`;
    document.getElementById("cart-tax").textContent = `${tax.toFixed(0)} ج.م`;
    document.getElementById("cart-total-price").textContent = `${total.toFixed(0)} ج.م`;
}

window.changeQty = function(id, val) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += val;
        if (item.qty <= 0) {
            removeCartItem(id);
        } else {
            updateCartUI();
        }
    }
};

window.removeCartItem = function(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
};

function handleCheckout() {
    if (cart.length === 0) return;
    
    // Show a premium Success reservation order notification
    alert("شكرًا لك! تم إرسال طلب الأطباق الخاص بك مباشرة إلى المطبخ لإعدادها طازجة.\nسيكون طلبك جاهزاً أو في طريقه إليك قريباً!");
    
    cart = [];
    updateCartUI();
    closeCart();
}

// --- GALLERY LIGHTBOX IMAGES ---
let activeGalleryIndex = 0;
const galleryImages = [
    { src: "gallery1.jpeg", title: "أناقة الصالة والضيافة" },
    { src: "gallery2.jpeg", title: "جلساتنا الرومانسية الدافئة" },
    { src: "gallery3.jpeg", title: "عشق واهتمام بالتفاصيل" },
    { src: "gallery4.jpeg", title: "مشروبات وحلويات فاخرة" },
    { src: "gallery5.jpeg", title: "جلسات VIP الفخمة" },
    { src: "gallery6.jpeg", title: "إبداع طهاتنا أمام عينيك" }
];

function initGalleryLightbox() {
    const items = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("gallery-lightbox");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const prevBtn = document.getElementById("lightbox-prev-btn");
    const nextBtn = document.getElementById("lightbox-next-btn");
    
    items.forEach(item => {
        item.addEventListener("click", () => {
            const index = parseInt(item.getAttribute("data-index"));
            openLightbox(index);
        });
    });
    
    closeBtn.addEventListener("click", closeLightbox);
    
    // Close on clicking backdrop
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    prevBtn.addEventListener("click", showPrevGalleryImage);
    nextBtn.addEventListener("click", showNextGalleryImage);
    
    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("open")) return;
        
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") showPrevGalleryImage(); // In RTL, Right arrow goes to prev/next depending on layout, here prev
        if (e.key === "ArrowLeft") showNextGalleryImage();
    });
}

function openLightbox(index) {
    activeGalleryIndex = index;
    const lightbox = document.getElementById("gallery-lightbox");
    const img = document.getElementById("lightbox-active-img");
    
    img.src = galleryImages[activeGalleryIndex].src;
    img.alt = galleryImages[activeGalleryIndex].title;
    
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden"; // lock page scrolling
}

function closeLightbox() {
    document.getElementById("gallery-lightbox").classList.remove("open");
    document.body.style.overflow = ""; // restore scrolling
}

function showPrevGalleryImage() {
    activeGalleryIndex = (activeGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById("lightbox-active-img").src = galleryImages[activeGalleryIndex].src;
}

function showNextGalleryImage() {
    activeGalleryIndex = (activeGalleryIndex + 1) % galleryImages.length;
    document.getElementById("lightbox-active-img").src = galleryImages[activeGalleryIndex].src;
}

// --- MOBILE RESPONSIVE NAV MENU ---
function initMobileNavMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const menu = document.getElementById("nav-menu");
    const links = document.querySelectorAll(".nav-link");
    
    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.classList.toggle("open");
        
        // toggle burger icon to close 'x' icon
        const icon = toggleBtn.querySelector("i");
        if (menu.classList.contains("open")) {
            icon.className = "fa-solid fa-xmark";
        } else {
            icon.className = "fa-solid fa-bars-staggered";
        }
    });
    
    // Close menu when clicking link
    links.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            toggleBtn.querySelector("i").className = "fa-solid fa-bars-staggered";
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
            menu.classList.remove("open");
            toggleBtn.querySelector("i").className = "fa-solid fa-bars-staggered";
        }
    });
}

// --- RESERVATION BOOKING FORM & SUCCESS MODAL ---
function initBookingForm() {
    const form = document.getElementById("restaurant-booking-form");
    const modal = document.getElementById("success-modal");
    const closeBtn = document.getElementById("success-modal-close-btn");
    
    // Default booking date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    document.getElementById("book-date").value = `${yyyy}-${mm}-${dd}`;
    document.getElementById("book-date").min = `${yyyy}-${mm}-${dd}`; // cannot book past days
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Form field values gather
        const name = document.getElementById("book-name").value.trim();
        const phone = document.getElementById("book-phone").value.trim();
        const email = document.getElementById("book-email").value.trim();
        const guests = document.getElementById("book-guests").options[document.getElementById("book-guests").selectedIndex].text;
        const date = document.getElementById("book-date").value;
        const time = document.getElementById("book-time").options[document.getElementById("book-time").selectedIndex].text;
        
        // Simple Egyptian Mobile Validation (01xxxxxxxxx)
        const phoneRegex = /^01[0125]\d{8}$/;
        if (!phoneRegex.test(phone)) {
            alert("يرجى إدخال رقم هاتف مصري صحيح مكون من ١١ رقماً ويبدأ بـ 01 (مثال: 01012345678)");
            return;
        }

        // Show premium modal card success message
        document.getElementById("success-modal-title").textContent = `شكرًا لك يا ${name}! تم تأكيد الحجز بنجاح.`;
        document.getElementById("success-modal-desc").innerHTML = `
            لقد تم حجز طاولة لـ <strong>(${guests})</strong> بنجاح.<br>
            الموعد: <strong>${date}</strong> في تمام الساعة <strong>${time}</strong>.<br>
            تم إرسال رسالة نصية لتأكيد الحجز إلى رقم جوالك <strong>${phone}</strong>.<br><br>
            بانتظارك لتذوق أشهى المأكولات الفاخرة!
        `;
        
        modal.classList.add("open");
        
        // Reset form
        form.reset();
        document.getElementById("book-date").value = `${yyyy}-${mm}-${dd}`;
    });
    
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("open");
    });
    
    // Close modal on escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            modal.classList.remove("open");
        }
    });
}
