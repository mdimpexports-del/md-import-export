import { useState } from 'react';
import './BuyerPage.css';

const PRODUCTS = [
  {
    tag: 'Textiles & Apparel',
    name: 'Clothes',
    meta: 'Cotton garments, knitted fabrics & Coimbatore apparel',
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Indian Origin',
    name: 'Spices',
    meta: 'Turmeric, black pepper, cardamom & red chili',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Dry Fruits & Nuts',
    name: 'Nuts',
    meta: 'Premium cashews, almonds, pistachios & walnuts',
    img: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'Farm Fresh Produce',
    name: 'Vegetables',
    meta: 'Export-grade onions, drumsticks, chilies & greens',
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  },
];

const FAQS = [
  {
    q: 'Do I need a 10-character IEC Code to buy from MD EXPORTS & IMPORTS?',
    a: 'Yes, for international import/export trade shipments a valid 10-character IEC Code is required during portal registration.',
  },
  {
    q: 'How does Cash on Delivery via WhatsApp checkout work?',
    a: 'Select your products, click "Send Inquiry" or order directly on WhatsApp (+91 9952455610). Our team confirms stock, shipping terms, and COD dispatch right in chat.',
  },
  {
    q: 'Can I order mixed containers of clothes, spices, nuts, and vegetables?',
    a: 'Yes. We consolidate multi-category orders directly from Coimbatore and South Indian supplier networks.',
  },
  {
    q: 'What is the minimum order quantity (MOQ)?',
    a: 'Trial sample orders start from low carton MOQs. Bulk container buyers qualify for priority export pricing.',
  },
  {
    q: 'How do you guarantee product freshness and quality?',
    a: 'Every shipment undergoes manual grading, moisture checking, and export-standard packaging before dispatch.',
  },
  {
    q: 'How can I contact Managing Director Mathan Duraisamy?',
    a: 'Use the inquiry form below, email mdimpexports@gmail.com, or message directly on WhatsApp at +91 9952455610.',
  },
];

export default function BuyerPage({ onBackToLogin , onSwitchToSeller }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Spices & Dry Fruits');
  const [note, setNote] = useState('');

  const handleWhatsAppInquiry = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello MD EXPORTS & IMPORTS!\n\nName: ${name}\nEmail: ${email}\nInterested in: ${category}\nNote: ${note || 'Requesting latest price list & COD options.'}`
    );
    window.open(`https://wa.me/919952455610?text=${message}`, '_blank');
  };

  return (
    <div className="bp-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#061A33', color: '#FAF7F0', padding: '10px 24px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif' }}>
        <span><strong style={{ color: '#E5C158' }}>BUYER PORTAL</strong> &mdash; MD Exports &amp; Imports</span>
        <button type='button' onClick={() => onSwitchToSeller && onSwitchToSeller()} style={{ background: '#E5C158', color: '#061A33', border: 'none', padding: '7px 16px', borderRadius: '999px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>Switch to Seller Page &rarr;</button>
      </div>
      {/* Top Navbar */}
      <header className="bp-header">
        <a href="#top" className="bp-brand">
          <img src="/logo.png" alt="MD EXPORTS Logo" />
          <span>MD EXPORTS</span>
        </a>

        <nav className="bp-nav">
          <a href="#products" className="bp-pill bp-pill-gold">Products</a>
          <a href="#plans" className="bp-pill bp-pill-soft">Trade Plans</a>
          <a href="#faq" className="bp-pill bp-pill-cream">FAQ</a>
          <button
            type="button"
            className="bp-pill bp-pill-navy"
            onClick={onBackToLogin}
          >
            Account Login
          </button>
        </nav>
      </header>

      {/* SECTION 1: Split Hero */}
      <section id="top" className="bp-hero-split">
        <div className="bp-hero-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=85"
            alt="Premium Indian Spices for Export"
          />
          <div className="bp-hero-img-caption">Sourced in Coimbatore • Shipped Worldwide</div>
        </div>

        <div className="bp-hero-content">
          <p className="bp-eyebrow">Your Trade. Your Partnership.</p>
          <h1 className="bp-title">Better Sourcing.<br />Global Reach.</h1>
          <p className="bp-serif">
            Exporting isn’t just logistics—it’s trust, consistency, and quality you can rely on shipment after shipment.
          </p>
          <p className="bp-serif">
            MD EXPORTS &amp; IMPORTS brings premium clothes, aromatic spices, hand-picked nuts, and farm-fresh vegetables together in one seamless B2B buyer portal.
          </p>
          <p className="bp-quote">— Direct from India. Delivered to your market.</p>
          <a href="#products" className="bp-text-link">Explore Our Products &rarr;</a>
        </div>
      </section>

      {/* SECTION 2: Trade Plans */}
      <section id="plans" className="bp-plans-section">
        <div>
          <p className="bp-eyebrow">Flexible B2B Sourcing</p>
          <h2 className="bp-title">Your Orders.<br />Your Rhythm.</h2>
          <p className="bp-serif">
            One verified buyer portal. Two ways to trade with confidence. Cash on Delivery available via WhatsApp checkout.
          </p>
          <ul className="bp-check-list">
            <li>Clothes, spices, nuts &amp; fresh vegetables</li>
            <li>IEC-verified export compliance</li>
            <li>Direct WhatsApp Cash on Delivery support</li>
            <li>Managed from Coimbatore, Tamil Nadu, India</li>
          </ul>
        </div>

        <div className="bp-cards-pair">
          <div className="bp-plan-card bp-plan-light">
            <div>
              <div className="bp-plan-top">
                <span className="bp-plan-step">01 — Trial Order</span>
              </div>
              <div className="bp-plan-name">Sample</div>
              <div className="bp-plan-price">MOQ 50</div>
              <div className="bp-plan-unit">/ kg or pcs</div>
              <p className="bp-plan-desc">
                Test quality, packaging, and delivery speed with a flexible starter order.
              </p>
            </div>
            <div>
              <a
                href="https://wa.me/919952455610?text=Hi%20MD%20EXPORTS%2C%20I%20would%20like%20to%20place%20a%20Sample%20Order."
                target="_blank"
                rel="noreferrer"
                className="bp-pill bp-pill-navy"
                style={{ display: 'block', textAlign: 'center' }}
              >
                Order Sample &#8599;
              </a>
              <p className="bp-plan-note">WhatsApp COD confirmation</p>
            </div>
          </div>

          <div className="bp-plan-card bp-plan-dark">
            <div>
              <div className="bp-plan-top">
                <span className="bp-plan-step">02 — Bulk Partner</span>
                <span className="bp-badge-gold">Best Value</span>
              </div>
              <div className="bp-plan-name">Container</div>
              <div className="bp-plan-price">FCL</div>
              <div className="bp-plan-unit">/ custom export rate</div>
              <p className="bp-plan-desc">
                Full-container priority sourcing across textiles, spices, dry fruits, and produce.
              </p>
            </div>
            <div>
              <a
                href="https://wa.me/919952455610?text=Hi%20MD%20EXPORTS%2C%20I%20would%20like%20a%20Bulk%20Container%20Quote."
                target="_blank"
                rel="noreferrer"
                className="bp-pill bp-pill-gold"
                style={{ display: 'block', textAlign: 'center' }}
              >
                Request Quote &#8599;
              </a>
              <p className="bp-plan-note">Dedicated export manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 4-Column Showcase (Clothes, Spices, Nuts, Vegetables) */}
      <section id="products" className="bp-gallery-section">
        <div className="bp-gallery-header">
          <h2 className="bp-title" style={{ marginBottom: 0 }}>
            Premium Quality.<br />Direct Supply.
          </h2>
          <p className="bp-serif" style={{ marginBottom: 0, maxWidth: 320 }}>
            The best part of sourcing with us? You don’t have to juggle multiple suppliers.
          </p>
        </div>

        <div className="bp-gallery-grid">
          {PRODUCTS.map((item) => (
            <div
              key={item.name}
              className="bp-product-card"
              onClick={() => {
                setCategory(item.name);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <img src={item.img} alt={item.name} />
              <div className="bp-product-overlay">
                <span className="bp-product-tag">{item.tag}</span>
                <div className="bp-product-name">{item.name}</div>
                <div className="bp-product-meta">{item.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: FAQ Accordion */}
      <section id="faq" className="bp-faq-section">
        <div className="bp-faq-inner">
          <div>
            <p className="bp-eyebrow">A Few Things You Might Be Wondering</p>
            <h2 className="bp-title">Let’s Clear<br />The Air.</h2>
          </div>

          <div className="bp-faq-list">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="bp-faq-item">
                <button
                  type="button"
                  className="bp-faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <span>{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && <p className="bp-faq-a">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Dark Contact / WhatsApp Inquiry */}
      <section id="contact" className="bp-contact-section">
        <div className="bp-contact-inner">
          <div>
            <p className="bp-eyebrow" style={{ color: '#E5C158' }}>Good Trade Starts Here</p>
            <h2 className="bp-contact-title">Come Say<br />Hello.</h2>
            <p className="bp-contact-sub">
              Ready to source clothes, spices, nuts, or fresh vegetables? Send your requirement directly to our WhatsApp desk.
            </p>
            <p className="bp-location">
              Coimbatore, Tamil Nadu, India<br />
              Mathan Duraisamy &bull; +91 9952455610
            </p>
          </div>

          <form onSubmit={handleWhatsAppInquiry}>
            <div className="bp-form-grid">
              <div className="bp-field">
                <label>Your name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="bp-field">
                <label>Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="bp-field">
              <label>I’m interested in</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Clothes &amp; Textiles</option>
                <option>Spices</option>
                <option>Nuts &amp; Dry Fruits</option>
                <option>Fresh Vegetables</option>
                <option>Mixed Container Inquiry</option>
              </select>
            </div>

            <div className="bp-field">
              <label>Order quantity &amp; note (optional)</label>
              <textarea
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className="bp-pill bp-pill-gold" style={{ padding: '14px 28px' }}>
              Send via WhatsApp &#8599;
            </button>
          </form>
        </div>
      </section>

      {/* SECTION 6: Massive Wordmark Footer */}
      <footer className="bp-footer">
        <div className="bp-giant-wordmark">MD EXPORTS</div>
        <div className="bp-footer-bar">
          <div><strong>MD EXPORTS</strong> &nbsp; Coimbatore, India</div>
          <div className="bp-footer-links">
            <a href="#products">Products</a>
            <a href="#plans">Trade Plans</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Say Hello &#8599;</a>
          </div>
          <div style={{ fontFamily: 'Newsreader, Georgia, serif', fontStyle: 'italic', textTransform: 'none', fontSize: 13 }}>
            Connecting markets. Building partnerships.
          </div>
        </div>
      </footer>
    </div>
  );
}




