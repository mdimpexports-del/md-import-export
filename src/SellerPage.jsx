import { useState } from 'react';
import './SellerPage.css';

const CATEGORY_IMAGES = {
  'Clothes & Textiles': 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80',
  Spices: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
  'Nuts & Dry Fruits': 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=80',
  'Fresh Vegetables': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  Other: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
};

const INITIAL_POSTS = [
  {
    id: 1,
    title: 'Organic Erode Turmeric',
    category: 'Spices',
    price: 'Contact for Quote',
    moq: '500 kg',
    description: 'High-curcumin sun-dried turmeric fingers packed in export-grade jute bags.',
    img: CATEGORY_IMAGES.Spices,
  },
  {
    id: 2,
    title: 'Combed Cotton T-Shirts',
    category: 'Clothes & Textiles',
    price: 'Contact for Quote',
    moq: '200 pcs',
    description: '180 GSM bio-washed cotton apparel directly from Coimbatore knitting units.',
    img: CATEGORY_IMAGES['Clothes & Textiles'],
  },
  {
    id: 3,
    title: 'W320 Cashew Kernels',
    category: 'Nuts & Dry Fruits',
    price: 'Contact for Quote',
    moq: '100 kg',
    description: 'Vacuum-packed whole white cashew nuts ready for global retail and wholesale.',
    img: CATEGORY_IMAGES['Nuts & Dry Fruits'],
  },
];

const FAQS = [
  {
    q: 'How do I post a new product listing?',
    a: 'Click the "+ Post Product" button in the top navigation or hero section, fill in your product title, category, price, MOQ, and description, then click Publish.',
  },
  {
    q: 'Can I list any type of export product?',
    a: 'Yes. In addition to clothes, spices, nuts, and fresh vegetables, you can select "Other" to post custom B2B export inventory.',
  },
  {
    q: 'How do buyers contact me about my posted items?',
    a: 'Once connected to your Node.js API, verified buyers will be able to inquire directly from the Buyer Portal or via WhatsApp (+91 9952455610).',
  },
  {
    q: 'Is an IEC Code required for sellers?',
    a: 'Yes, all sellers trading internationally through MD EXPORTS & IMPORTS must register with a valid 10-character IEC Code.',
  },
];

export default function SellerPage({ userEmail, onBackToLogin , onSwitchToBuyer }) {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [showModal, setShowModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const [newPost, setNewPost] = useState({
    title: '',
    category: 'Spices',
    price: '',
    moq: '',
    description: '',
    imageUrl: '',
  });

  const handleCreatePost = (e) => {
    e.preventDefault();
    const created = {
      id: Date.now(),
      title: newPost.title.trim(),
      category: newPost.category,
      price: newPost.price.trim() || 'On Request',
      moq: newPost.moq.trim() || 'Negotiable',
      description: newPost.description.trim(),
      img: newPost.imageUrl.trim() || CATEGORY_IMAGES[newPost.category] || CATEGORY_IMAGES.Other,
    };
    setPosts((prev) => [created, ...prev]);
    setNewPost({ title: '', category: 'Spices', price: '', moq: '', description: '', imageUrl: '' });
    setShowModal(false);
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="sp-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#061A33', color: '#FAF7F0', padding: '10px 24px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif' }}>
        <span><strong style={{ color: '#E5C158' }}>SELLER PORTAL</strong> &mdash; MD Exports &amp; Imports</span>
        <button type='button' onClick={() => onSwitchToBuyer && onSwitchToBuyer()} style={{ background: '#E5C158', color: '#061A33', border: 'none', padding: '7px 16px', borderRadius: '999px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>Switch to Buyer Page &rarr;</button>
      </div>
      {/* Floating Pill Navbar */}
      <header className="sp-header">
        <a href="#story" className="sp-brand">
          <img src="/logo.png" alt="MD EXPORTS" />
          <div className="sp-brand-text">
            MD EXPORTS<br />
            <span style={{ color: '#C9A028', fontSize: 9 }}>Seller Studio</span>
          </div>
        </a>

        <nav className="sp-pill-nav">
          <a href="#story" className="sp-nav-link active">01 Overview</a>
          <a href="#reach" className="sp-nav-link">02 Reach</a>
          <a href="#listings" className="sp-nav-link">03 Listings ({posts.length})</a>
          <a href="#faq" className="sp-nav-link">04 FAQ</a>
        </nav>

        <div className="sp-header-actions">
          <button
            type="button"
            className="sp-post-btn sp-post-btn-gold"
            onClick={() => setShowModal(true)}
          >
            + Post Product
          </button>
          <button
            type="button"
            className="sp-link-btn"
            onClick={onBackToLogin}
          >
            Sign Out
          </button>
        </div>
      </header>

            {/* TOP HERO BANNER */}
      <div className="sp-top-banner">
        <div className="sp-top-banner-inner">
          <img
            src="/selller.jpeg"
            alt="MD Exports - Connecting Markets. Building Partnerships."
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', borderRadius: '14px' }}
          />
        </div>
      </div>

      {/* 01 - STORY / OVERVIEW */}
      <section id="story" className="sp-section">
        <div className="sp-section-header">
          <span className="sp-index-label">01 — Seller Portal</span>
          <span className="sp-meta-right">{userEmail || 'Verified Exporter'}</span>
        </div>

        <div className="sp-story-grid">
          <div>
            <p className="sp-eyebrow">The Next Chapter of Your Business</p>
            <h1 className="sp-serif-title">
              Listing was only<br />
              the <em>beginning.</em>
            </h1>
            <div className="sp-hero-actions">
              <button
                type="button"
                className="sp-post-btn"
                onClick={() => setShowModal(true)}
              >
                + Post What You Sell
              </button>
              <a href="#listings" className="sp-link-btn" style={{ textDecoration: 'none' }}>
                View Your Listings &rarr;
              </a>
            </div>
          </div>

          <div>
            <p className="sp-story-lead">
              Your products are ready.<br />
              Global buyers are searching right now.
            </p>
            <p className="sp-body">
              Welcome to the MD EXPORTS &amp; IMPORTS Seller Studio. Post your textiles, spices, nuts, fresh vegetables, or custom export goods in seconds—and showcase them directly to verified international buyers.
            </p>
            <p className="sp-body">
              No clutter. No complex dashboards. Just clear pricing, minimum order quantities, and direct WhatsApp &amp; B2B trade connections managed from Coimbatore, India.
            </p>
          </div>
        </div>
      </section>

      {/* 02 - GLOBAL REACH */}
      <section id="reach" className="sp-section" style={{ paddingTop: 20 }}>
        <div className="sp-section-header">
          <span className="sp-index-label">02 — Global Trade</span>
          <span className="sp-meta-right">Direct Sourcing Network</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
          <h2 className="sp-serif-title">
            Local roots.<br />
            <em>Global buyers.</em>
          </h2>
          <p className="sp-body" style={{ maxWidth: 280, marginBottom: 0 }}>
            Vast markets. Reliable logistics.<br />
            A business built one shipment at a time.
          </p>
        </div>

        <div className="sp-banner-wrap">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85"
            alt="Global Export Logistics"
          />
          <div className="sp-banner-caption">
            <span>Coimbatore to Worldwide Markets</span>
            <span>IEC-Verified Trade Partner</span>
          </div>
        </div>

        <div className="sp-pillars">
          <div className="sp-pillar">
            <h3>Publish in seconds.</h3>
            <p>Use the + Post Product button to add your item, category, target price, and MOQ instantly.</p>
          </div>
          <div className="sp-pillar">
            <h3>Verified inquiries.</h3>
            <p>Connect only with registered buyers and serious bulk container partners across the globe.</p>
          </div>
          <div className="sp-pillar">
            <h3>Direct support.</h3>
            <p>Managed under MD Exports with seamless WhatsApp confirmation and COD coordination.</p>
          </div>
        </div>
      </section>

      {/* 03 - LISTINGS & POST SHOWCASE */}
      <section id="listings" className="sp-section" style={{ paddingTop: 20 }}>
        <div className="sp-section-header">
          <span className="sp-index-label">03 — Your Listings</span>
          <span className="sp-meta-right">{posts.length} Active Posts</span>
        </div>

        {posts.length > 0 && (
          <div className="sp-listing-feature">
            <img src={posts[0].img} alt={posts[0].title} className="sp-listing-img" />
            <div>
              <p className="sp-eyebrow" style={{ color: '#C9A028' }}>Featured Live Post • {posts[0].category}</p>
              <h2 className="sp-serif-title" style={{ fontSize: 48, marginBottom: 12 }}>
                {posts[0].title}
              </h2>
              <p className="sp-body">{posts[0].description}</p>
              <div style={{ display: 'flex', gap: 28, margin: '24px 0', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 38, fontWeight: 600 }}>
                  {posts[0].price}
                </span>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5A6472' }}>
                  MOQ: {posts[0].moq}
                </span>
              </div>
              <button
                type="button"
                className="sp-post-btn sp-post-btn-gold"
                onClick={() => setShowModal(true)}
              >
                + Post Another Product
              </button>
            </div>
          </div>
        )}

        <div className="sp-listings-grid">
          {posts.map((post) => (
            <div key={post.id} className="sp-card">
              <img src={post.img} alt={post.title} />
              <div className="sp-card-body">
                <div>
                  <div className="sp-card-cat">{post.category}</div>
                  <div className="sp-card-title">{post.title}</div>
                  <p className="sp-card-desc">{post.description}</p>
                </div>
                <div className="sp-card-footer">
                  <span>{post.price} • MOQ {post.moq}</span>
                  <button
                    type="button"
                    className="sp-del-btn"
                    onClick={() => handleDelete(post.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 - QUOTE & FAQ */}
      <section id="faq" className="sp-section" style={{ paddingTop: 20 }}>
        <div className="sp-section-header">
          <span className="sp-index-label">04 — Managing Director</span>
          <span className="sp-meta-right">A Note From MD</span>
        </div>

        <blockquote className="sp-quote-block">
          “Great export partnerships are built on quality you can see and <em>trust you can keep.</em>”
        </blockquote>

        <div className="sp-faq-grid" style={{ marginTop: 64 }}>
          <div>
            <p className="sp-eyebrow">Before You Ship</p>
            <h2 className="sp-serif-title" style={{ fontSize: 48 }}>
              A few seller<br /><em>details.</em>
            </h2>
          </div>

          <div>
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="sp-faq-item">
                <button
                  type="button"
                  className="sp-faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <span style={{ color: '#C9A028', fontSize: 18 }}>{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && <p className="sp-faq-a">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="sp-footer">
        <div>
          <div className="sp-footer-brand">MD Exports</div>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A6472' }}>
            Coimbatore, India • Mathan Duraisamy
          </div>
        </div>
        <div className="sp-footer-links">
          <a href="#story">Overview</a>
          <a href="#listings">Listings</a>
          <a href="#faq">FAQ</a>
          <a href="https://wa.me/919952455610" target="_blank" rel="noreferrer">WhatsApp &#8599;</a>
        </div>
      </footer>

      {/* + POST PRODUCT MODAL */}
      {showModal && (
        <div className="sp-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sp-modal-header">
              <h3 className="sp-modal-title">Post a Product</h3>
              <button
                type="button"
                className="sp-close-btn"
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreatePost}>
              <div className="sp-field">
                <label>Product Name *</label>
                <input
                  type="text"
                  required
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                />
              </div>

              <div className="sp-field">
                <label>Category *</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                >
                  <option>Spices</option>
                  <option>Clothes &amp; Textiles</option>
                  <option>Nuts &amp; Dry Fruits</option>
                  <option>Fresh Vegetables</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="sp-row-2">
                <div className="sp-field">
                  <label>Price *</label>
                  <input
                    type="text"
                    required
                    value={newPost.price}
                    onChange={(e) => setNewPost({ ...newPost, price: e.target.value })}
                  />
                </div>
                <div className="sp-field">
                  <label>Min Order Qty (MOQ) *</label>
                  <input
                    type="text"
                    required
                    value={newPost.moq}
                    onChange={(e) => setNewPost({ ...newPost, moq: e.target.value })}
                  />
                </div>
              </div>

              <div className="sp-field">
                <label>Image URL (optional)</label>
                <input
                  type="url"
                  value={newPost.imageUrl}
                  onChange={(e) => setNewPost({ ...newPost, imageUrl: e.target.value })}
                />
              </div>

              <div className="sp-field">
                <label>Product Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newPost.description}
                  onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="sp-post-btn sp-post-btn-gold"
                style={{ width: '100%', padding: '14px', marginTop: 8 }}
              >
                Publish Product Listing &rarr;
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}










