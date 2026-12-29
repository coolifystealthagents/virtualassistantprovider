const assigned = {
  'virtual-assistant-alumni-donor-record-cleanup-queue': '/images/article-stock/virtual-assistant-alumni-donor-record-cleanup-queue.webp',
  'virtual-assistant-construction-submittal-register': '/thumbnails/december-10/virtual-assistant-construction-submittal-register.webp',
  'virtual-assistant-dental-insurance-verification-queue': '/thumbnails/december-11/virtual-assistant-dental-insurance-verification-queue.webp',
  'virtual-assistant-freight-damage-claim-evidence-pack': '/thumbnails/december-12/virtual-assistant-freight-damage-claim-evidence-pack.webp',
  'virtual-assistant-laboratory-equipment-service-renewal-pack': '/thumbnails/december-13/virtual-assistant-laboratory-equipment-service-renewal-pack.webp',
  'virtual-assistant-marketplace-listing-change-log': '/thumbnails/december-15/virtual-assistant-marketplace-listing-change-log.webp',
  'virtual-assistant-services': '/thumbnails/december-16/virtual-assistant-services.webp',
  'virtual-assistant-companies': '/thumbnails/december-17/virtual-assistant-companies.webp',
  'belay-virtual-assistant': '/thumbnails/december-29/belay-virtual-assistant.webp',
};
const photos = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"];

export function stockCover(slug) {
  const key = String(slug || '').split('/').filter(Boolean).pop() || '';
  if (Object.hasOwn(assigned, key)) return assigned[key];
  let hash = 0;
  for (const character of key) hash = (Math.imul(hash, 31) + character.charCodeAt(0)) >>> 0;
  return '/images/article-stock/bank/' + photos[hash % photos.length] + '.webp';
}
