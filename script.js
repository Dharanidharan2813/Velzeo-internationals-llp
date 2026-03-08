/* ===== PRODUCT POPUP ===== */
function openProduct(product) {
    const data = {
        eggs: {
            title: "Farm Fresh Eggs",
            image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800",
            description: "We supply high-quality table eggs from hygienic, well-managed layer farms. Each egg is carefully graded, cleaned, and packed to withstand international transit while retaining freshness and shell strength. Packing options include trays, cartons, and bulk solutions to match your market. VELZEO eggs are selected to meet the expectations of buyers who cannot compromise on safety, freshness, and appearance."
        },
        fruits: {
            title: "Fresh Fruits",
            image: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=800",
            description: "Our fresh fruits are sourced from some of India's most fertile growing regions. We work with trusted growers to ensure fruits are harvested at the right maturity, quickly moved into packing, and prepared for export with maximum care. Naturally ripened, free from harmful ripening agents, graded based on size, colour, and quality. Your customers receive fruits that look good on the shelf, taste fresh, and travel well."
        },
        vegetables: {
            title: "Fresh Vegetables",
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
            description: "We export farm-fresh vegetables grown under clean and responsible practices. After harvest, vegetables are cleaned, sorted, and packed to maintain freshness during their journey from farm to foreign markets. Suitable for wholesale, retail, and HORECA channels. Our goal is simple: vegetables that arrive at your destination looking as fresh as when they left the farm."
        },
        spices: {
            title: "Authentic Indian Spices",
            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800",
            description: "India is known worldwide for its spices — and VELZEO brings that heritage to your market. We offer a curated range of authentic Indian spices with rich aroma, colour, and flavour. Sourced from trusted spice-growing regions, pure and natural with no artificial colours or filler powders. Available in whole or ground form; bulk bags or private-label packaging available on request."
        }
    };

    const item = data[product];
    document.getElementById("popupImage").src = item.image;
    document.getElementById("popupTitle").innerText = item.title;
    document.getElementById("popupDescription").innerText = item.description;
    document.getElementById("productPopup").style.display = "flex";
}

function closeProduct() {
    document.getElementById("productPopup").style.display = "none";
}

/* ===== SERVICE POPUP ===== */
function openService(type) {
    const services = {
        quality: {
            title: "Quality Control & Verification",
            description: "At VELZEO, quality is non-negotiable. Every product we handle passes through multiple checks before it is cleared for export. We ensure rigorous inspection for freshness, size, appearance, and hygiene. Only verified and reliable suppliers are part of our network. Packing is done to protect the product for long-distance transport. Shipments adhere to relevant standards and buyer specifications. Our systems are built so that quality is designed, not guessed."
        },
        documentation: {
            title: "Documentation & Transparency",
            description: "In international trade, a shipment is only as smooth as its documentation. VELZEO treats this with the seriousness it deserves. We manage commercial invoices, packing lists, and related export documents. We ensure compliance with destination-country requirements and clear, timely sharing of copies so you always know the status. Our approach is simple: no surprises, no confusion — only clear paperwork and clear communication."
        },
        logistics: {
            title: "Logistics & Delivery",
            description: "We understand how critical timing is in the food and agri-trade business. VELZEO works with reliable logistics and shipping partners across air, sea, and land routes to ensure shipments are dispatched on schedule, monitored throughout transit, and delivered with proper coordination at origin and destination. We offer shipments under EXW, FOB, and CIF terms, depending on buyer requirements. Every shipment feels predictable, trackable, and stress-free."
        },
        global: {
            title: "Global Reach",
            description: "VELZEO Internationals proudly serves clients across the UK, South Asia, the UAE, Qatar, and other growing markets. We focus on building long-term relationships, not one-time transactions. Many of our clients stay with us because they value consistent quality over time, honest feedback on availability and seasons, and professional communication and follow-through. Each successful shipment strengthens our belief that trust is the real product we export."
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
function openPopup() {
    document.getElementById("enquiryModal").style.display = "flex";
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
    if (e.target === modal) closeEnquiry();
    if (e.target === productPopup) closeProduct();
    if (e.target === servicePopup) closeService();
});
