// ==========================================
// إعدادات قاعدة بيانات Supabase (SQL/PostgreSQL)
// ==========================================
// لربط موقعك بقاعدة بيانات حقيقية لكي تظهر التعديلات عند جميع المستخدمين:
// 1. قم بإنشاء مشروع مجاني على موقع Supabase (supabase.com).
// 2. من الإعدادات (Settings) -> (API)، انسخ الرابط (Project URL) والمفتاح السري (anon/public key).
// 3. قم بإنشاء جدول (Table) في قسم (Table Editor) باسم `products` ويحتوي على:
//    - عمود `id` (نوعه int4 وهو Primary Key).
//    - عمود `data` (نوعه JSONB).
// 4. قم بإيقاف (RLS) من إعدادات الجدول ليسهل عليك الكتابة والقراءة.
// 5. قم بتغيير المتغير USE_SUPABASE إلى true وضع الرابط والمفتاح بالأسفل.
// ==========================================

const USE_SUPABASE = true; // غيّر هذه إلى true عند الانتهاء من تجهيز Supabase

const supabaseUrl = "https://glwclarkqmslceqapfxr.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdsd2NsYXJrcW1zbGNlcWFwZnhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0Mjk0MjMsImV4cCI6MjA5NjAwNTQyM30.Mthc0V4HApkP-zpIe0dCToUzCvG2ksUrMnLUdUSoEIM";

// دالة جلب المنتجات من SQL
async function getProductsData() {
    if (USE_SUPABASE) {
        try {
            const response = await fetch(`${supabaseUrl}/rest/v1/products?select=data&id=eq.1`, {
                headers: {
                    'apikey': supabaseKey,
                    'Authorization': `Bearer ${supabaseKey}`
                }
            });
            const result = await response.json();
            
            if (result && result.length > 0 && result[0].data) {
                return result[0].data;
            } else {
                // إذا كان الجدول فارغاً، نحفظ المنتجات الافتراضية لأول مرة
                await saveProductsData(defaultProducts);
                return defaultProducts;
            }
        } catch (error) {
            console.error("خطأ في جلب البيانات من Supabase:", error);
            return defaultProducts;
        }
    } else {
        // الطريقة الحالية (تخزين محلي)
        let products = localStorage.getItem("foodLover_products");
        if (!products) {
            localStorage.setItem("foodLover_products", JSON.stringify(defaultProducts));
            return defaultProducts;
        }
        return JSON.parse(products);
    }
}

// دالة حفظ المنتجات إلى SQL
async function saveProductsData(products) {
    if (USE_SUPABASE) {
        try {
            const response = await fetch(`${supabaseUrl}/rest/v1/products`, {
                method: 'POST',
                headers: {
                    'apikey': supabaseKey,
                    'Authorization': `Bearer ${supabaseKey}`,
                    'Content-Type': 'application/json',
                    'Prefer': 'resolution=merge-duplicates' // لتحديث البيانات إذا كان الـ id موجود
                },
                body: JSON.stringify({ id: 1, data: products }) // يتم حفظ كل المنتجات كـ JSON في صف واحد لسهولة الإدارة
            });
            if(!response.ok) {
                console.error("حدث خطأ أثناء حفظ البيانات:", await response.text());
            }
        } catch (error) {
            console.error("خطأ في الاتصال بقاعدة بيانات Supabase:", error);
        }
    } else {
        // الطريقة الحالية
        localStorage.setItem("foodLover_products", JSON.stringify(products));
    }
}
