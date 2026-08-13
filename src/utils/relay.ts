const RELAY_ENDPOINT = process.env.RELAY_ENDPOINT || '';

export const RELAY_CONFIG = {
    ENDPOINT: RELAY_ENDPOINT
};

export const escapeHTML = (text: string): string => {
    if (!text) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};
