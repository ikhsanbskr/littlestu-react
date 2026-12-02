export default function Topbar({ text, shopeeUrl, tiktokUrl }) {
  return (
    <div className="topbar" role="region" aria-label="Informasi toko">
      <div className="topbar-inner">
        <p className="topbar-text">
          {text || 'Pakaian anak ukuran S–5L · Katun lembut · Kirim seluruh Indonesia'}
        </p>
        <div className="topbar-links">
          <a href={shopeeUrl} target="_blank" rel="noopener noreferrer">
            Shopee Resmi
          </a>
          <span aria-hidden="true">·</span>
          <a href={tiktokUrl} target="_blank" rel="noopener noreferrer">
            TikTok Shop
          </a>
          <span aria-hidden="true">·</span>
          <a href="#size-guide">Cek ukuran</a>
        </div>
      </div>
    </div>
  );
}
