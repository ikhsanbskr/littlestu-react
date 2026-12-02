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
        <div className="reviews-block" data-reveal>
          <h2>Ulasan pembeli · 4,9 / 5</h2>

          <div className="reviews-list">
            {reviews.map((rev, idx) => (
              <article className="review-card" key={rev.id} data-reveal style={{ '--stagger': `${idx * 65}ms` }}>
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

        <div className="faq-block" id="faq" data-reveal style={{ '--stagger': '90ms' }}>
          <h2>Pertanyaan umum</h2>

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
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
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
