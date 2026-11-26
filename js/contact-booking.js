(function () {
    'use strict';
    
    // ==== CONFIGURATION ====
    const WHATSAPP_NUMBER = "917560952693"; 

    const form = document.getElementById('whatsappBookingForm');
    const submitBtn = document.getElementById('waSubmitBtn');

    // Helper: sanitize text for WhatsApp URL (encode)
    function encodeText(text) {
        return encodeURIComponent(text);
    }

    // Format date to a friendlier string (optional)
    function formatDate(dateString) {
        if (!dateString) return 'Not specified';
        const d = new Date(dateString + 'T00:00:00'); // ensure local timezone
        if (isNaN(d.getTime())) return dateString;
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }

    // Main handler
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get values
        const name = document.getElementById('wa_name').value.trim();
        const email = document.getElementById('wa_email').value.trim();
        const phone = document.getElementById('wa_phone').value.trim();
        const service = document.getElementById('wa_service').value;
        const date = document.getElementById('wa_date').value;
        const message = document.getElementById('wa_message').value.trim();

        // Validate required fields (HTML required already handles most, but double-check)
        if (!name || !email || !phone || !service || !date) {
            alert('Please fill in all required fields (marked with *).');
            return;
        }

        // Build the WhatsApp message text
        const formattedDate = formatDate(date);

        const lines = [
            "🌟 *NEW BOOKING / ENQUIRY* 🌟",
            "",
            "👤 *Name:* " + name,
            "📧 *Email:* " + email,
            "📞 *Phone:* " + phone,
            "🛎️ *Service:* " + service,
            "📅 *Date:* " + formattedDate,
            "",
            "📝 *Message:*",
            (message || "—")
        ];

        const text = lines.join("\n");
        const encodedText = encodeURIComponent(text);

        // Build WhatsApp URL
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

        // Open in new tab
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    // Optional: Disable button after click to prevent double click (not necessary but nice)
    // We just leave normal behavior.
})();
