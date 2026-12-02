export const FALLBACK_IMG = `${import.meta.env.BASE_URL}images/placeholder.svg`;

export function imgUrl(path) {
  if (!path) return FALLBACK_IMG;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function buildWaUrl(whatsappNumber, text) {
  const num = whatsappNumber || '6281288107710';
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export function formatRupiah(num) {
  return Number(num || 0).toLocaleString('id-ID');
}

export function handleImgError(e) {
  if (e.currentTarget.dataset.fallbackApplied) return;
  e.currentTarget.dataset.fallbackApplied = '1';
  e.currentTarget.src = FALLBACK_IMG;
}
