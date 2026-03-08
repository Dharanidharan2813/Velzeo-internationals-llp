// ============================================================
// GOOGLE SHEETS INTEGRATION — SETUP INSTRUCTIONS
// ============================================================
// 1. Go to https://sheets.google.com — create a new spreadsheet
// 2. In Row 1, add these headers (one per column):
//    Timestamp | Full Name | Email | Phone | Company | Product Interest | Message
// 3. Click Extensions → Apps Script
// 4. Delete all existing code, paste the Apps Script code below (between the /* */ block)
// 5. Click Save (floppy disk icon)
// 6. Click Deploy → New Deployment
//    - Type: Web App
//    - Execute as: Me
//    - Who has access: Anyone
// 7. Click Deploy → Authorize → Copy the Web App URL
// 8. Paste that URL as the value of GOOGLE_SHEET_URL below (replace YOUR_GOOGLE_APPS_SCRIPT_URL)
// ============================================================

const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbyiuYtVcZafGwAi1reL_AV5-6Z_74K5saIpsfWc7drTP7i8EwCevNcvw4je0k7Q2kRq/exec";

/* ── PASTE THIS INTO GOOGLE APPS SCRIPT ──────────────────────
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data  = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    data.name,
    data.email,
    data.phone,
    data.company,
    data.product,
    data.message
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
───────────────────────────────────────────────────────────── */

/* ===== SUBMIT ENQUIRY TO GOOGLE SHEET ===== */
async function submitEnquiry(event) {
    event.preventDefault();

    const btn      = document.getElementById("submitBtn");
    const statusEl = document.getElementById("formStatus");

    const name    = document.getElementById("inp_name").value.trim();
    const email   = document.getElementById("inp_email").value.trim();
    const phone   = document.getElementById("inp_phone").value.trim();
    const company = document.getElementById("inp_company").value.trim();
    const product = document.getElementById("inp_product").value;
    const message = document.getElementById("inp_message").value.trim();

    if (!name || !email) {
        showStatus("Please fill in your name and email.", "error");
        return;
    }

    if (GOOGLE_SHEET_URL === "YOUR_GOOGLE_APPS_SCRIPT_URL") {
        showStatus("⚠️ Google Sheet not linked yet — follow the setup steps in script.js.", "error");
        return;
    }

    btn.disabled    = true;
    btn.textContent = "Sending…";

    try {
        await fetch(GOOGLE_SHEET_URL, {
            method: "POST",
            mode:   "no-cors",   // Google Apps Script requires this
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone, company, product, message })
        });

        showStatus("✅ Enquiry submitted! We'll be in touch within 24 hours.", "success");
        document.getElementById("enquiryForm").reset();
        btn.textContent = "Submitted ✓";

        setTimeout(() => {
            closeEnquiry();
            btn.disabled    = false;
            btn.textContent = "Submit Enquiry";
            statusEl.style.display = "none";
        }, 3000);

    } catch (err) {
        showStatus("Something went wrong. Please WhatsApp us at +91 9003350190.", "error");
        btn.disabled    = false;
        btn.textContent = "Submit Enquiry";
    }
}

function showStatus(msg, type) {
    const el = document.getElementById("formStatus");
    if (!el) return;
    el.textContent        = msg;
    el.style.display      = "block";
    el.style.padding      = "12px 16px";
    el.style.borderRadius = "6px";
    el.style.marginBottom = "12px";
    el.style.fontWeight   = "500";
    el.style.fontSize     = "14px";
    el.style.background   = type === "success" ? "#d1fae5" : "#fee2e2";
    el.style.color        = type === "success" ? "#065f46" : "#991b1b";
    el.style.border       = type === "success" ? "1px solid #6ee7b7" : "1px solid #fca5a5";
}

/* ===== PRODUCT POPUP ===== */
function openProduct(product) {
    const data = {
        eggs: {
            title: "Farm Fresh Eggs",
            image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800",
            description: "We supply high-quality table eggs from hygienic, well-managed layer farms. Each egg is carefully graded, cleaned, and packed to withstand international transit while retaining freshness and shell strength. Packing options include trays, cartons, and bulk solutions. VELZEO eggs are selected to meet the expectations of buyers who cannot compromise on safety, freshness, and appearance."
        },
        fruits: {
            title: "Fresh Fruits",
            image: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=800",
            description: "Our fresh fruits are sourced from India's most fertile growing regions. We work with trusted growers to ensure fruits are harvested at the right maturity, quickly moved into packing, and prepared for export with maximum care. Naturally ripened, free from harmful ripening agents, graded based on size, colour, and quality."
        },
        vegetables: {
            title: "Fresh Vegetables",
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
            description: "We export farm-fresh vegetables grown under clean and responsible practices. After harvest, vegetables are cleaned, sorted, and packed to maintain freshness. Suitable for wholesale, retail, and HORECA channels. Our goal: vegetables that arrive looking as fresh as when they left the farm."
        },
        spices: {
            title: "Authentic Indian Spices",
            image: "images/spices.jpeg",
            description: "India is known worldwide for its spices — and VELZEO brings that heritage to your market. A curated range of authentic Indian spices with rich aroma, colour, and flavour. Sourced from trusted spice-growing regions, pure and natural with no artificial colours or filler powders. Available in whole or ground form; bulk bags or private-label packaging available on request."
        },
        coconut: {
            title: "Fresh Coconuts",
            image: "https://images.unsplash.com/photo-1587334207060-23b6e61abb72?w=800",
            description: "India is one of the world's largest coconut producers, and VELZEO brings the finest quality coconuts straight from the groves to international markets. Naturally harvested, graded, and packed to preserve freshness and flavour across long shipping distances. Available as whole fresh, husked, or dehusked coconuts in mesh bags, cartons, or bulk — tailored to your market needs."
        }
    };

    const item = data[product];
    document.getElementById("popupImage").src = item.image;
    document.getElementById("popupTitle").innerText = item.title;
    document.getElementById("popupDescription").innerText = item.description;
    document.getElementById("productPopup").style.display = "flex";

    // Pre-select product in dropdown
    const sel = document.getElementById("inp_product");
    if (sel) {
        for (let o of sel.options) {
            if (o.value === product) { sel.value = product; break; }
        }
    }
}

function closeProduct() {
    document.getElementById("productPopup").style.display = "none";
}

/* ===== SERVICE POPUP ===== */
function openService(type) {
    const services = {
        quality: {
            title: "Quality Control & Verification",
            description: "At VELZEO, quality is non-negotiable. Every product passes through multiple checks before export — rigorous inspection for freshness, size, appearance, and hygiene. Only verified suppliers are in our network. Packing is done to protect product for long-distance transport. Quality is designed, not guessed."
        },
        documentation: {
            title: "Documentation & Transparency",
            description: "In international trade, a shipment is only as smooth as its documentation. We manage commercial invoices, packing lists, and all export documents. Compliance with destination-country requirements, clear timely sharing, and proactive updates. No surprises — only clear paperwork and clear communication."
        },
        logistics: {
            title: "Logistics & Delivery",
            description: "We work with reliable logistics and shipping partners across air, sea, and land routes. Shipments are dispatched on schedule, monitored throughout transit, and delivered with proper coordination. We offer EXW, FOB, and CIF trade terms depending on buyer requirements."
        },
        global: {
            title: "Global Reach",
            description: "VELZEO proudly serves clients across the UK, UAE, Qatar, South Asia, and growing markets. We focus on long-term relationships — not one-time transactions. Clients value consistent quality, honest feedback on availability, and professional communication. Trust is the real product we export."
        }
    };

    const svc = services[type];
    document.getElementById("serviceTitle").innerText = svc.title;
    document.getElementById("serviceDescription").innerText = svc.description;
    document.getElementById("servicePopup").style.display = "flex";
}

function closeService() {
    document.getElementById("servicePopup").style.display = "none";
}

/* ===== ENQUIRY MODAL ===== */
function openPopup(preselect) {
    document.getElementById("enquiryModal").style.display = "flex";
    if (preselect) {
        const sel = document.getElementById("inp_product");
        if (sel) sel.value = preselect;
    }
}

function closeEnquiry() {
    document.getElementById("enquiryModal").style.display = "none";
}

/* ===== SIDEBAR ===== */
function openSidebar() {
    document.getElementById("contactSidebar").classList.add("active");
}

function closeSidebar() {
    document.getElementById("contactSidebar").classList.remove("active");
}

/* Close on outside click */
window.addEventListener("click", function(e) {
    const modal = document.getElementById("enquiryModal");
    const productPopup = document.getElementById("productPopup");
    const servicePopup = document.getElementById("servicePopup");
    if (e.target === modal)        closeEnquiry();
    if (e.target === productPopup) closeProduct();
    if (e.target === servicePopup) closeService();
});
