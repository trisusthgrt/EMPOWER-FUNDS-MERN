const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#1A3636"/>
      <text x="50%" y="50%" fill="#ffffff" font-size="36" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif">EmpowerFunds</text>
    </svg>`
  );

export const getCampaignImage = (images?: string[]) => {
  if (images && images.length > 0 && images[0]) {
    return images[0];
  }
  return FALLBACK_IMAGE;
};
