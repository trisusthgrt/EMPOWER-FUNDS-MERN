const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0F3D3E"/>
          <stop offset="100%" stop-color="#195556"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="660" cy="110" r="140" fill="#D4653E" fill-opacity="0.14"/>
      <circle cx="140" cy="400" r="180" fill="#ffffff" fill-opacity="0.05"/>
      <g transform="translate(400,225)" fill="none" stroke="#ffffff" stroke-opacity="0.88" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M0 18s-26-16-26-34a14 14 0 0 1 26-7 14 14 0 0 1 26 7c0 18-26 34-26 34z"/>
      </g>
      <text x="50%" y="60%" fill="#ffffff" fill-opacity="0.9" font-size="28" font-weight="600" letter-spacing="1" text-anchor="middle" dominant-baseline="middle" font-family="system-ui, sans-serif">EmpowerFunds</text>
      <text x="50%" y="68%" fill="#d8e3e2" font-size="14" letter-spacing="2" text-anchor="middle" dominant-baseline="middle" font-family="system-ui, sans-serif">COMMUNITY CAMPAIGN</text>
    </svg>`
  );

export const getCampaignImage = (images?: string[]) => {
  if (images && images.length > 0 && images[0]) {
    return images[0];
  }
  return FALLBACK_IMAGE;
};
