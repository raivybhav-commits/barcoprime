/* ==========================================================================
   BARACO PRIME - WhatsApp Inquiry Redirect Helper
   ========================================================================== */

const WHATSAPP_NUMBER = '971565035848';

/**
 * Formats inquiry form fields into a WhatsApp message and opens wa.me.
 * Must be called synchronously inside a user submit handler to avoid popup blockers.
 *
 * @param {string} title - Header line for the WhatsApp message
 * @param {Array<{ label: string, value: string }>} fields - Ordered label/value pairs
 */
export function sendInquiryToWhatsApp(title, fields) {
  const lines = [`*${title}*`, ''];

  for (const { label, value } of fields) {
    const trimmed = (value || '').trim();
    if (trimmed) {
      lines.push(`*${label}:* ${trimmed}`);
    }
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  const popup = window.open(url, '_blank', 'noopener,noreferrer');

  if (!popup) {
    window.location.href = url;
  }
}
