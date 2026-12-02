import { useState } from 'react';

export default function ReviewsFaqSection({ reviews, faqs }) {
  const [openFaqIds, setOpenFaqIds] = useState(() => (faqs.length > 0 ? new Set([faqs[0].id]) : new Set()));

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="reviews-faq" id="reviews-faq" aria-label="Ulasan pelanggan dan tanya jawab">
      <div className="reviews-faq-inner">
        <div className="reviews-block reveal">
          <p className="section-eyebrow">Kata Orang Tua · ★ 4.9/5.0</p>
          <h2>Dipercaya Ibu &amp; Si Kecil</h2>
          <p className="reviews-intro">
            Ulasan asli dari orang tua yang telah berbelanja melalui toko resmi LITTLESTU.
          </p>

          <div className="reviews-list">
            {reviews.map((rev) => (
              <article className="review-card" key={rev.id}>
                <div className="review-top">
                  <span className="review-stars" aria-label={`Rating ${rev.rating} dari 5`}>
                    {'★'.repeat(Number(rev.rating) || 5)}
                  </span>
                  <span className="review-tag">{rev.product_tag}</span>
                </div>
                <p className="review-quote">“{rev.quote}”</p>
                <footer className="review-author">
                  <strong>{rev.author_name}</strong> · {rev.city}
                </footer>
              </article>
            ))}
          </div>
        </div>

        <div className="faq-block reveal" id="faq">
          <p className="section-eyebrow">Tanya Jawab (FAQ)</p>
          <h2>Informasi Pemesanan &amp; Perawatan</h2>
          <p className="reviews-intro">
            Jawaban singkat untuk pertanyaan yang paling sering diajukan sebelum memesan.
          </p>

          <div className="faq-list">
            {faqs.map((faq) => {
              const isOpen = openFaqIds.has(faq.id);
              return (
                <div className="faq-item" key={faq.id}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '–' : '+'}
                    </span>
                  </button>
                  <div className={`faq-answer${isOpen ? ' is-open' : ''}`}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
