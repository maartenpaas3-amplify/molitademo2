/**
 * Contact configuration for Molita Switzerland
 * Centralized contact numbers & links for easy updates across the entire site.
 */

// WhatsApp: vul hier alleen de gebruikersnaam in (zonder @).
// Zolang dit leeg is, zijn alle WhatsApp-knoppen en -links op de site verborgen.
export const WHATSAPP_USERNAME: string = '';

export const SHOW_WHATSAPP = WHATSAPP_USERNAME !== '';

// Human-readable format for display
export const WHATSAPP_DISPLAY = `@${WHATSAPP_USERNAME}`;

// Direct WhatsApp URL
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_USERNAME}`;
