import { useRef, useState } from 'react';

const NEWSLETTER_KEY = 'littlestu_newsletter_v1';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus({
        type: 'error',
        text: 'Format email belum sesuai. Contoh: nama@email.com',
      });
      inputRef.current?.focus();
      return;
    }

    let list = [];
    try {
      const raw = localStorage.getItem(NEWSLETTER_KEY);
      if (raw) list = JSON.parse(raw);
    } catch (_) {
      list = [];
    }

    if (Array.isArray(list) && list.includes(value)) {
      setStatus({
        type: 'success',
        text: 'Email kamu sudah terdaftar di keluarga LITTLESTU. Terima kasih!',
      });
      return;
    }

    try {
      const nextList = Array.isArray(list) ? [...list, value] : [value];
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(nextList));
    } catch (_) {}

    setEmail('');
    setStatus({
      type: 'success',
      text: 'Terima kasih! Email kamu berhasil didaftarkan untuk kabar koleksi terbaru.',
    });
  };

  return (
    <section className="newsletter reveal" aria-label="Berlangganan kabar terbaru">
      <div className="newsletter-inner">
        <span className="section-eyebrow">Kabar Koleksi Baru</span>
        <h2>Join Our Little Family</h2>
        <p>Daftarkan email kamu untuk mendapatkan info rilis koleksi baru dan penawaran eksklusif lebih dulu.</p>
        <form id="newsletterForm" noValidate onSubmit={handleSubmit}>
          <div className="newsletter-field">
            <label className="visually-hidden" htmlFor="newsletterEmail">
              Alamat email
            </label>
            <input
              ref={inputRef}
              type="email"
              id="newsletterEmail"
              name="email"
              placeholder="Masukkan alamat email kamu…"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Berlangganan
            </button>
          </div>
          <p
            className={`form-message${
              status.type === 'error' ? ' is-error' : status.type === 'success' ? ' is-success' : ''
            }`}
            id="newsletterMessage"
            role="alert"
            aria-live="polite"
          >
            {status.text}
          </p>
        </form>
      </div>
    </section>
  );
}
