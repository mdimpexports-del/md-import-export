import { useState, useEffect } from 'react';
import './AdminPage.css';

const INITIAL_ORDERS = [
  {
    id: '#MD-5552351',
    date: '1 Jan 2027, 09:15 AM',
    buyer: 'Arjun Exports LLC',
    location: 'Dubai, UAE',
    status: 'On Delivery',
    phone: '+971 50 123 4567',
    note: 'Please include phytosanitary certificate and vacuum-pack all spice cartons.',
    items: [
      { name: 'Organic Erode Turmeric', qty: '2,000 kg', spec: 'Export Grade A' },
      { name: 'W320 Cashew Kernels', qty: '800 kg', spec: 'Vacuum Packed' },
      { name: 'Combed Cotton T-Shirts', qty: '980 pcs', spec: '180 GSM Bio-washed' },
    ],
  },
  {
    id: '#MD-5552352',
    date: '31 Dec 2026, 04:40 PM',
    buyer: 'Global Looms UK',
    location: 'London, UK',
    status: 'New Order',
    phone: '+44 20 7946 0958',
    note: '180 GSM bio-washed cotton preferred. Confirm vessel schedule.',
    items: [
      { name: 'Combed Cotton T-Shirts', qty: '2,420 pcs', spec: '180 GSM Bio-washed' },
    ],
  },
  {
    id: '#MD-5552353',
    date: '28 Dec 2026, 11:20 AM',
    buyer: 'Pacific Fresh Imports',
    location: 'Singapore',
    status: 'Delivered',
    phone: '+65 6789 1234',
    note: 'Cold-chain container delivery completed on time.',
    items: [
      { name: 'Fresh Export Vegetables', qty: '3,200 kg', spec: 'Cold-Chain Certified' },
    ],
  },
];

const REVIEWS = [
  {
    product: 'Organic Erode Turmeric',
    text: 'High curcumin percentage and clean export-grade jute bags. Cleared customs without a single delay.',
    author: 'Arjun Exports LLC',
    rating: '4.9',
  },
  {
    product: 'Combed Cotton T-Shirts',
    text: 'Fabric quality from Coimbatore units is consistently reliable. Great stitching and on-time shipment.',
    author: 'Global Looms UK',
    rating: '4.8',
  },
  {
    product: 'W320 Cashew Kernels',
    text: 'Whole white kernels arrived crisp and vacuum-sealed. Very responsive WhatsApp coordination.',
    author: 'Pacific Fresh Imports',
    rating: '4.7',
  },
];

export default function AdminPage({ userEmail, onBackToLogin }) {
  const [tab, setTab] = useState('orders'); // 'orders' | 'details' | 'submissions' | 'reviews'
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState(INITIAL_ORDERS[0]);
  const [search, setSearch] = useState('');
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/submissions')
      .then((res) => res.json())
      .then((data) => setSubmissions(Array.isArray(data) ? data : []))
      .catch(() => setSubmissions([]));

    fetch('http://localhost:5000/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setOrders(data);
          setSelectedOrder((prev) => prev || data[0]);
        }
      })
      .catch(() => {});
  }, [tab]);

  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.buyer.toLowerCase().includes(search.toLowerCase()) ||
      o.location.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (selectedOrder.id === id) {
      setSelectedOrder((prev) => ({ ...prev, status }));
    }
  };

  const updateSubmissionStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:5000/api/submissions/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
    } catch (e) {
      console.error(e);
    }
    setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const deleteSubmission = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/submissions/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch (e) {
      console.error(e);
    }
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
  };

  const statusClass = (status) => {
    if (status === 'Delivered' || status === 'Approved') return 'pill-delivered';
    if (status === 'On Delivery') return 'pill-transit';
    return 'pill-new';
  };

  return (
    <div className="ad-layout">
      <aside className="ad-sidebar">
        <div>
          <div className="ad-brand">
            <img src="/logo.png" alt="MD Exports" />
            <div>
              <div className="ad-brand-name">MD EXPORTS</div>
              <div className="ad-brand-role">Admin Console</div>
            </div>
          </div>

          <nav className="ad-nav">
            <button type="button" className={`ad-nav-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
              <span>Order List</span>
              <span className="ad-badge">{orders.length}</span>
            </button>
            <button type="button" className={`ad-nav-btn ${tab === 'details' ? 'active' : ''}`} onClick={() => setTab('details')}>
              <span>Order Details</span>
            </button>
            <button type="button" className={`ad-nav-btn ${tab === 'submissions' ? 'active' : ''}`} onClick={() => setTab('submissions')}>
              <span>Seller Products</span>
              <span className="ad-badge">{submissions.length}</span>
            </button>
            <button type="button" className={`ad-nav-btn ${tab === 'reviews' ? 'active' : ''}`} onClick={() => setTab('reviews')}>
              <span>Customer Reviews</span>
            </button>
          </nav>
        </div>

        <div className="ad-sidebar-cta">
          <h4>Need Trade Support?</h4>
          <p>Reach Mathan Duraisamy directly for IEC or shipment inquiries.</p>
          <a href="https://wa.me/919952455610" target="_blank" rel="noreferrer">
            <button type="button" className="ad-cta-btn">WhatsApp Support</button>
          </a>
        </div>
      </aside>

      <main className="ad-main">
        <header className="ad-topbar">
          <input
            type="text"
            className="ad-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="ad-topbar-right">
            <span className="ad-admin-chip">{userEmail || 'mdimpexports@gmail.com'}</span>
            <button type="button" className="ad-signout" onClick={onBackToLogin}>
              Sign Out
            </button>
          </div>
        </header>

        <div className="ad-content">
          {tab === 'orders' && (
            <>
              <div className="ad-page-head">
                <div>
                  <h1 className="ad-page-title">Orders</h1>
                  <p className="ad-breadcrumb">Dashboard / Order List</p>
                </div>
              </div>
              <div className="ad-card ad-table-wrap">
                <table className="ad-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Buyer Name</th>
                      <th>Destination</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td><strong>{order.id}</strong></td>
                        <td>{order.date}</td>
                        <td>{order.buyer}</td>
                        <td>{order.location}</td>
                        <td><span className={`ad-status-pill ${statusClass(order.status)}`}>{order.status}</span></td>
                        <td style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="ad-action-btn" onClick={() => { setSelectedOrder(order); setTab('details'); }}>
                            View Details
                          </button>
                          {order.status === 'New Order' && (
                            <button type="button" className="ad-action-btn" onClick={() => updateStatus(order.id, 'On Delivery')}>
                              Approve
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === 'details' && (
            <>
              <div className="ad-page-head">
                <div>
                  <h1 className="ad-page-title">Order ID {selectedOrder.id}</h1>
                  <p className="ad-breadcrumb">Orders / Order Details</p>
                </div>
                <span className={`ad-status-pill ${statusClass(selectedOrder.status)}`}>{selectedOrder.status}</span>
              </div>
              <div className="ad-details-grid">
                <div className="ad-card">
                  <div className="ad-profile-box">
                    <div className="ad-avatar">{selectedOrder.buyer.slice(0, 2).toUpperCase()}</div>
                    <h3 style={{ fontSize: 16, color: '#061A33' }}>{selectedOrder.buyer}</h3>
                    <p style={{ fontSize: 12, color: '#6C7686', marginTop: 4 }}>{selectedOrder.location}</p>
                    <p style={{ fontSize: 12, color: '#C9A028', fontWeight: 600, marginTop: 6 }}>{selectedOrder.phone}</p>
                  </div>
                  <div className="ad-note-box">
                    <strong style={{ display: 'block', marginBottom: 4, color: '#E5C158' }}>Order Note</strong>
                    {selectedOrder.note}
                  </div>
                  <div>
                    <h4 style={{ fontSize: 13, marginBottom: 10 }}>Order History</h4>
                    <div className="ad-timeline">
                      <div className="ad-tl-item"><span className="ad-tl-dot" /><div><strong>Order Created</strong><br /><span style={{ color: '#6C7686' }}>{selectedOrder.date}</span></div></div>
                      <div className="ad-tl-item"><span className="ad-tl-dot" /><div><strong>Status: {selectedOrder.status}</strong><br /><span style={{ color: '#6C7686' }}>Updated by Admin</span></div></div>
                    </div>
                  </div>
                </div>
                <div className="ad-card">
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>Shipment Items</h3>
                  <div className="ad-table-wrap">
                    <table className="ad-table">
                      <thead><tr><th>Product</th><th>Qty</th><th>Specification</th></tr></thead>
                      <tbody>
                        {selectedOrder.items.map((item) => (
                          <tr key={item.name}>
                            <td><strong>{item.name}</strong></td>
                            <td>{item.qty}</td>
                            <td>{item.spec}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: 20, gap: 10 }}>
                    <button type="button" className="ad-action-btn" onClick={() => updateStatus(selectedOrder.id, 'On Delivery')}>Mark On Delivery</button>
                    <button type="button" className="ad-action-btn" onClick={() => updateStatus(selectedOrder.id, 'Delivered')}>Mark Delivered</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === 'submissions' && (
            <>
              <div className="ad-page-head">
                <div>
                  <h1 className="ad-page-title">Seller Submitted Products</h1>
                  <p className="ad-breadcrumb">Private to Admin &mdash; Not visible to Buyers</p>
                </div>
              </div>

              <div className="ad-card ad-table-wrap">
                {submissions.length === 0 ? (
                  <p style={{ color: '#6C7686', fontSize: 13 }}>
                    No seller products submitted yet. When a seller posts a product from the Seller Portal, it will appear here exclusively for Admin review.
                  </p>
                ) : (
                  <table className="ad-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Quantity / MOQ</th>
                        <th>Seller Email</th>
                        <th>IEC Code</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((item) => (
                        <tr key={item.id}>
                          <td>{item.date}</td>
                          <td><strong>{item.productName}</strong></td>
                          <td>{item.category || 'General'}</td>
                          <td>{item.quantity || 'N/A'}</td>
                          <td>{item.sellerEmail}</td>
                          <td>{item.iecCode || 'N/A'}</td>
                          <td><span className={`ad-status-pill ${statusClass(item.status)}`}>{item.status}</span></td>
                          <td style={{ display: 'flex', gap: 6 }}>
                            <button type="button" className="ad-action-btn" onClick={() => updateSubmissionStatus(item.id, 'Approved')}>Approve</button>
                            <button type="button" className="ad-action-btn" onClick={() => deleteSubmission(item.id)}>Remove</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {tab === 'reviews' && (
            <>
              <div className="ad-page-head">
                <div>
                  <h1 className="ad-page-title">Customer Reviews</h1>
                  <p className="ad-breadcrumb">Dashboard / Customer Reviews</p>
                </div>
              </div>
              <div className="ad-reviews-top">
                {REVIEWS.map((r) => (
                  <div key={r.product} className="ad-review-card">
                    <h4 style={{ fontSize: 14, color: '#061A33', marginBottom: 8 }}>{r.product}</h4>
                    <p style={{ fontSize: 13, color: '#6C7686', lineHeight: 1.5 }}>{r.text}</p>
                    <div className="ad-review-author">
                      <span>{r.author}</span>
                      <span style={{ color: '#E5C158' }}>&#9733; {r.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}



