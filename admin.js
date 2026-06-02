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

// Note: Products reading and saving is now handled by getProductsData() and saveProductsData() in firebase-config.js

// --- SECURE GATEKEEPER / LOGIN SYSTEM ---
function getAdminPassword() {
    return localStorage.getItem("foodLover_admin_pwd") || "admin123";
}

document.addEventListener("DOMContentLoaded", () => {
    const pwdInput = document.getElementById("admin-password-input");
    if (pwdInput) {
        pwdInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") attemptLogin();
        });
    }
    checkExistingSession();
    
    // Login Submit Handler
    document.getElementById("login-submit-btn").addEventListener("click", attemptLogin);
    
    // Logout Handler
    document.getElementById("admin-logout-btn").addEventListener("click", handleLogout);
    
    // Close Modal Button Handlers
    document.getElementById("edit-modal-close-btn").addEventListener("click", closeEditModal);
    document.getElementById("edit-modal-cancel-btn").addEventListener("click", (e) => {
        e.preventDefault();
        closeEditModal();
    });
    
    // Submit Product Edit Form
    document.getElementById("admin-edit-product-form").addEventListener("submit", saveEditedProduct);

    // Theme and Language Toggles
    initToggles();

    // Change Password Form Submit Handler
    const changePwdForm = document.getElementById("admin-change-password-form");
    if (changePwdForm) {
        changePwdForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const current = document.getElementById("current-password").value;
            const newPwd = document.getElementById("new-password").value;
            const confirmPwd = document.getElementById("confirm-new-password").value;
            
            if (current !== getAdminPassword()) {
                alert("كلمة المرور الحالية غير صحيحة!");
                return;
            }
            
            if (newPwd !== confirmPwd) {
                alert("كلمة المرور الجديدة غير متطابقة!");
                return;
            }
            
            if (newPwd.length < 4) {
                alert("كلمة المرور الجديدة يجب أن تكون 4 أحرف أو أرقام على الأقل!");
                return;
            }
            
            localStorage.setItem("foodLover_admin_pwd", newPwd);
            alert("تم تغيير كلمة المرور بنجاح!");
            closeChangePasswordModal();
        });
    }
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

function attemptLogin() {
    const input = document.getElementById("admin-password-input");
    const enteredPwd = input.value;
    
    if (enteredPwd === getAdminPassword()) {
        // Success
        document.getElementById("login-error-message").style.display = "none";
        sessionStorage.setItem("foodLover_admin_logged", "true");
        input.value = "";
        showDashboard();
    } else {
        // Error
        document.getElementById("login-error-message").style.display = "block";
        input.value = "";
        input.focus();
    }
}

function checkExistingSession() {
    const isLogged = sessionStorage.getItem("foodLover_admin_logged");
    if (isLogged === "true") {
        showDashboard();
    }
}

async function showDashboard() {
    document.getElementById("admin-login-screen").classList.add("hidden");
    document.getElementById("admin-dashboard-container").style.display = "block";
    await renderAdminStats();
    await renderAdminTable();
}

function handleLogout() {
    sessionStorage.removeItem("foodLover_admin_logged");
    // Reload page to show login screen
    window.location.reload();
}

// --- DASHBOARD RENDER LOGIC ---
const categoryNamesMap = {
    breakfast: "الفطور",
    lunch: "الغداء",
    dinner: "العشاء",
    dessert: "الحلويات"
};

async function renderAdminStats() {
    const products = await getProductsData();
    const totalCount = products.length;
    
    let saleCount = 0;
    let totalPriceSum = 0;
    let hiddenCount = 0;
    
    products.forEach(p => {
        if (!p.visible) {
            hiddenCount++;
        }
        if (p.originalPrice && p.originalPrice > p.price) {
            saleCount++;
        }
        totalPriceSum += p.price;
    });
    
    const avgPrice = (totalPriceSum / totalCount).toFixed(1);
    
    // Update stats text content
    document.getElementById("stats-total-count").textContent = totalCount;
    document.getElementById("stats-sale-count").textContent = saleCount;
    document.getElementById("stats-avg-price").textContent = `${avgPrice} ج.م`;
    document.getElementById("stats-hidden-count").textContent = hiddenCount;
}

async function renderAdminTable() {
    const products = await getProductsData();
    const tbody = document.getElementById("admin-products-table-body");
    tbody.innerHTML = "";
    
    products.forEach(product => {
        const tr = document.createElement("tr");
        
        // Calculate discount percentage
        let discountText = "لا يوجد";
        if (product.originalPrice && product.originalPrice > product.price) {
            const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            discountText = `خصم ${pct}%`;
        }
        
        const visibilityStatus = product.visible 
            ? `<span style="color: #2ecc71; font-weight: 600;"><i class="fa-solid fa-circle-check"></i> معروض</span>` 
            : `<span style="color: #95a5a6; font-weight: 600;"><i class="fa-solid fa-circle-minus"></i> مخفي</span>`;
            
        const visibilityBtnIcon = product.visible ? "fa-eye-slash" : "fa-eye";
        const visibilityBtnClass = product.visible ? "" : "hidden-item";
        const visibilityBtnTitle = product.visible ? "إخفاء من الموقع" : "إظهار في الموقع";
        
        tr.innerHTML = `
            <td><img src="${product.image}" class="admin-table-img" alt="${product.title}"></td>
            <td><strong style="color: #fff;">${product.title}</strong></td>
            <td><span class="admin-badge-category">${categoryNamesMap[product.category] || product.category}</span></td>
            <td><span style="color: var(--primary-gold); font-weight: 700;">${product.price} ج.م</span></td>
            <td><span>${product.originalPrice ? product.originalPrice + " ج.م" : "-"}</span></td>
            <td><span style="${discountText !== 'لا يوجد' ? 'color: #2ecc71; font-weight:700;' : 'color: var(--text-muted);'}">${discountText}</span></td>
            <td>${visibilityStatus}</td>
            <td>
                <div class="admin-actions-cell">
                    <button class="btn-action edit" onclick="openEditModal('${product.id}')" title="تعديل تفاصيل الطبق">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-action toggle-visible ${visibilityBtnClass}" onclick="toggleProductVisibility('${product.id}')" title="${visibilityBtnTitle}">
                        <i class="fa-solid ${visibilityBtnIcon}"></i>
                    </button>
                    <button class="btn-action discount" onclick="triggerDiscountPrompt('${product.id}')" title="تطبيق نسبة خصم سريعة">
                        <i class="fa-solid fa-tag"></i>
                    </button>
                </div>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
}

// --- ADMINISTRATIVE OPERATIONS ---

// Toggle visibility state of product
window.toggleProductVisibility = async function(id) {
    const products = await getProductsData();
    const product = products.find(p => p.id === id);
    if (product) {
        product.visible = !product.visible;
        await saveProductsData(products);
        await renderAdminTable();
        await renderAdminStats();
    }
};

// Trigger a quick discount percentages prompt
window.triggerDiscountPrompt = async function(id) {
    const products = await getProductsData();
    const product = products.find(p => p.id === id);
    if (product) {
        const pctInput = prompt(`أدخل نسبة الخصم المئوية للطبق (${product.title}) من 1% إلى 99%:\n(لإلغاء الخصم اكتب 0)`, "20");
        if (pctInput === null) return; // cancelled
        
        const pct = parseInt(pctInput);
        if (isNaN(pct) || pct < 0 || pct > 99) {
            alert("يرجى إدخال نسبة مئوية صحيحة بين 0 و 99");
            return;
        }
        
        if (pct === 0) {
            // Remove discount
            product.originalPrice = null;
            // Restore original price if we had it, otherwise keep current
            alert("تم إزالة التخفيض للطبق بنجاح!");
        } else {
            // Apply discount
            if (!product.originalPrice) {
                // Save current price as original
                product.originalPrice = product.price;
            }
            // Calculate new discounted price
            product.price = Math.round(product.originalPrice * (1 - (pct / 100)));
            alert(`تم تطبيق خصم بقيمة ${pct}% بنجاح!\nالسعر الأصلي: ${product.originalPrice} ج.م\nالسعر الجديد: ${product.price} ج.م`);
        }
        
        await saveProductsData(products);
        await renderAdminTable();
        await renderAdminStats();
    }
};

// Open Change Password Modal
window.openChangePasswordModal = function() {
    document.getElementById("current-password").value = "";
    document.getElementById("new-password").value = "";
    document.getElementById("confirm-new-password").value = "";
    document.getElementById("admin-change-password-modal").classList.add("open");
};

// Close Change Password Modal
window.closeChangePasswordModal = function() {
    document.getElementById("admin-change-password-modal").classList.remove("open");
};

// Open Add Product Modal Form
window.openAddModal = function() {
    document.getElementById("edit-modal-title").textContent = "إضافة طبق جديد";
    document.getElementById("edit-product-id").value = "";
    document.getElementById("edit-product-name").value = "";
    document.getElementById("edit-product-image").value = "";
    document.getElementById("edit-product-category").value = "breakfast";
    document.getElementById("edit-product-rating").value = "5";
    document.getElementById("edit-product-price").value = "";
    document.getElementById("edit-product-original-price").value = "";
    document.getElementById("edit-product-desc").value = "";
    document.getElementById("edit-product-visible").checked = true;
    
    // Show Modal
    document.getElementById("admin-edit-modal").classList.add("open");
};

// Open Edit Product Modal Form
window.openEditModal = async function(id) {
    const products = await getProductsData();
    const product = products.find(p => p.id === id);
    
    if (product) {
        document.getElementById("edit-modal-title").textContent = "تعديل بيانات الطبق";
        document.getElementById("edit-product-id").value = product.id;
        document.getElementById("edit-product-name").value = product.title;
        document.getElementById("edit-product-image").value = product.image;
        document.getElementById("edit-product-category").value = product.category;
        document.getElementById("edit-product-rating").value = product.rating;
        document.getElementById("edit-product-price").value = product.price;
        document.getElementById("edit-product-original-price").value = product.originalPrice || "";
        document.getElementById("edit-product-desc").value = product.desc;
        document.getElementById("edit-product-visible").checked = product.visible;
        
        // Show Modal
        document.getElementById("admin-edit-modal").classList.add("open");
    }
};

function closeEditModal() {
    document.getElementById("admin-edit-modal").classList.remove("open");
}

async function saveEditedProduct(e) {
    e.preventDefault();
    
    const id = document.getElementById("edit-product-id").value;
    const name = document.getElementById("edit-product-name").value;
    const image = document.getElementById("edit-product-image").value;
    const category = document.getElementById("edit-product-category").value;
    const rating = parseFloat(document.getElementById("edit-product-rating").value);
    const price = parseFloat(document.getElementById("edit-product-price").value);
    const originalPriceVal = document.getElementById("edit-product-original-price").value;
    const originalPrice = originalPriceVal !== "" ? parseFloat(originalPriceVal) : null;
    const desc = document.getElementById("edit-product-desc").value;
    const visible = document.getElementById("edit-product-visible").checked;
    
    // Check validation of prices
    if (originalPrice !== null && originalPrice <= price) {
        alert("تنبيه: السعر الأصلي يجب أن يكون أعلى من السعر بعد التخفيض لكي يظهر الخصم بشكل صحيح!");
    }
    
    const products = await getProductsData();
    
    if (id === "") {
        // Add new product
        const newProduct = {
            id: "food" + Date.now(),
            title: name,
            image: image,
            category: category,
            rating: rating,
            price: price,
            originalPrice: originalPrice,
            desc: desc,
            visible: visible
        };
        products.push(newProduct);
        await saveProductsData(products);
        closeEditModal();
        await renderAdminTable();
        await renderAdminStats();
        alert("تم إضافة الطبق الجديد بنجاح في الموقع!");
    } else {
        // Edit existing product
        const productIndex = products.findIndex(p => p.id === id);
        
        if (productIndex > -1) {
            // Update product attributes
            products[productIndex].title = name;
            products[productIndex].image = image;
            products[productIndex].category = category;
            products[productIndex].rating = rating;
            products[productIndex].price = price;
            products[productIndex].originalPrice = originalPrice;
            products[productIndex].desc = desc;
            products[productIndex].visible = visible;
            
            await saveProductsData(products);
            closeEditModal();
            
            // Refresh views
            await renderAdminTable();
            await renderAdminStats();
            
            alert("تم حفظ بيانات الطبق وتحديث الأسعار بنجاح في الموقع!");
        }
    }
}
