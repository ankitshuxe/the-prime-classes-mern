import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const EXAM_OPTIONS = ['Show All', 'Sainik School', 'UP Sainik', 'RMS', 'RIMC', 'Navodaya'];
const TYPE_OPTIONS = ['All for Selected Exam', 'Model Papers', 'Module Sets', 'Subject-Wise Books'];

export default function ProductsPage() {
  const { data } = useSiteData();
  const [products, setProducts] = useState([]);
  const [counts, setCounts] = useState({ featured: 6, merchandise: 3, flipkart: 47, amazon: 19, amazonAuthorTotal: 56 });
  const [selectedExam, setSelectedExam] = useState('Show All');
  const [selectedType, setSelectedType] = useState('All for Selected Exam');

  const [orderItem, setOrderItem] = useState(null);
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custCity, setCustCity] = useState('');
  const [qty, setQty] = useState(1);
  const [orderStatus, setOrderStatus] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedExam !== 'Show All') params.set('exam', selectedExam);
    if (selectedExam !== 'Show All' && selectedType !== 'All for Selected Exam') params.set('type', selectedType);
    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((json) => {
        setProducts(json.products || []);
        if (json.catalogueCounts) setCounts(json.catalogueCounts);
      })
      .catch(() => {});
  }, [selectedExam, selectedType]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (orderItem && !d.open) d.showModal();
    if (!orderItem && d.open) d.close();
  }, [orderItem]);

  async function submitOrder(e) {
    e.preventDefault();
    setOrderStatus(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSku: orderItem.sku,
          productTitle: orderItem.title,
          quantity: qty,
          price: orderItem.price,
          customerName: custName,
          phone: custPhone,
          city: custCity,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not submit order enquiry');
      setOrderStatus({ type: 'success', text: `Order enquiry saved (${json.order.orderRef})! Our team will confirm delivery on WhatsApp.` });
      setCustName('');
      setCustPhone('');
      setCustCity('');
      setQty(1);
    } catch (err) {
      setOrderStatus({ type: 'error', text: err.message });
    }
  }

  const featured = products.filter((p) => p.channel === 'featured');
  const merch = products.filter((p) => p.channel === 'merchandise');
  const flipkart = products.filter((p) => p.channel === 'flipkart');
  const amazon = products.filter((p) => p.channel === 'amazon');

  return (
    <>
      <section
        className="page-hero"
        style={{
          '--page-hero-bg':
            "url('https://plus.unsplash.com/premium_photo-1664372145541-4556b409492e?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Products &amp; Books</span>
          </div>
          <span className="kicker">Brahmastra Publishing &amp; Official Merchandise</span>
          <h1>
            Study Material, Books &amp; <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Merchandise</span>
          </h1>
          <p>
            Pattern-aligned model papers, subject modules, solved PYQs &amp; academy gear trusted by thousands
            of Sainik School, RMS, RIMC &amp; Navodaya aspirants nationwide.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '1.5rem' }}>
            <a href="#merch" className="btn btn-gold btn-sm">Official Merchandise ({counts.merchandise})</a>
            <a href="#flipkart-books" className="btn btn-outline-light btn-sm">Flipkart ({counts.flipkart} Books)</a>
            <a href="#amazon-books" className="btn btn-outline-light btn-sm">Amazon ({counts.amazon} Books)</a>
            <a href={data?.meta?.amazonStoreUrl} target="_blank" rel="noreferrer" className="btn btn-outline-light btn-sm">
              Amazon Brand Store <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Interactive 2-Step Exam Book Filter */}
      <section className="section section-tight section-white" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="card" style={{ background: 'var(--surface-alt)' }}>
            <div style={{ marginBottom: selectedExam !== 'Show All' ? '1rem' : 0 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--navy-950)', marginBottom: '0.55rem' }}>
                Step 1 — Choose Target Exam:
              </div>
              <div className="filter-pills">
                {EXAM_OPTIONS.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    className={`filter-pill ${selectedExam === ex ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedExam(ex);
                      setSelectedType('All for Selected Exam');
                    }}
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>

            {selectedExam !== 'Show All' && (
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--navy-950)', marginBottom: '0.55rem' }}>
                  Step 2 — Choose Book Type:
                </div>
                <div className="filter-pills">
                  {TYPE_OPTIONS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`filter-pill ${selectedType === t ? 'active' : ''}`}
                      onClick={() => setSelectedType(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p style={{ margin: '0.85rem 0 0', fontSize: '0.84rem', fontWeight: 600, color: 'var(--teal-600)' }} role="status">
              {selectedExam === 'Show All'
                ? `Showing ${products.length} curated highlights from ${counts.flipkart} Flipkart & ${counts.amazon} Amazon listings (${counts.amazonAuthorTotal} total author listings).`
                : `Showing ${products.length} book listing(s) for ${selectedExam}${selectedType !== 'All for Selected Exam' ? ` · ${selectedType}` : ''}.`}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Model Paper Books */}
      {featured.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1.5rem' }}>
              Featured Model Paper Books ({featured.length})
            </h2>
            <div className="grid-3">
              {featured.map((item) => (
                <article key={item.sku} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 'var(--r-sm)' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="tag tag-navy">{item.exam}</span>
                    <strong style={{ color: 'var(--navy-950)', fontSize: '1.05rem' }}>
                      ₹{item.price}{' '}
                      <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', textDecoration: 'line-through', fontWeight: 500 }}>
                        ₹{item.mrp}
                      </span>
                    </strong>
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 800 }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)', flex: 1 }}>{item.description}</p>
                  <button
                    type="button"
                    className="btn btn-navy btn-sm"
                    onClick={() => {
                      setOrderStatus(null);
                      setOrderItem(item);
                    }}
                  >
                    <ShoppingBag size={15} aria-hidden="true" />
                    <span>Order / Enquire</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Official Merchandise */}
      {merch.length > 0 && (
        <section className="section section-alt" id="merch">
          <div className="container">
            <span className="kicker">Academy Gear</span>
            <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1.5rem' }}>
              Official Merchandise ({merch.length})
            </h2>
            <div className="grid-3">
              {merch.map((item) => (
                <article key={item.sku} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 'var(--r-sm)' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="tag tag-gold">Official Gear</span>
                    <strong>₹{item.price}</strong>
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)', flex: 1 }}>{item.description}</p>
                  <div style={{ display: 'flex', gap: '0.55rem' }}>
                    <button
                      type="button"
                      className="btn btn-navy btn-sm"
                      onClick={() => {
                        setOrderStatus(null);
                        setOrderItem(item);
                      }}
                    >
                      Quick Order
                    </button>
                    <a href={item.orderUrl} target="_blank" rel="noreferrer" className="btn btn-emerald btn-sm">
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Flipkart & Amazon Catalogues */}
      {(flipkart.length > 0 || amazon.length > 0) && (
        <section className="section" id="flipkart-books">
          <div className="container">
            {flipkart.length > 0 && (
              <>
                <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '0.4rem' }}>
                  Flipkart Books Catalogue ({counts.flipkart} Listings)
                </h2>
                <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
                  Model Papers &amp; Practice Sets (13) · Module Combos (8) · Maths (7) · Reasoning (5) · GK/Science (6) · English/Hindi (8)
                </p>
                <div className="grid-3" style={{ marginBottom: '3rem' }}>
                  {flipkart.map((item) => (
                    <article key={item.sku} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      <span className="tag tag-teal" style={{ alignSelf: 'flex-start' }}>{item.categoryLabel}</span>
                      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{item.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)', flex: 1 }}>{item.description}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
                        <strong style={{ color: 'var(--navy-950)' }}>₹{item.price}</strong>
                        <button
                          type="button"
                          className="btn btn-outline-navy btn-sm"
                          onClick={() => {
                            setOrderStatus(null);
                            setOrderItem(item);
                          }}
                        >
                          Order Now
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {amazon.length > 0 && (
              <div id="amazon-books">
                <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '0.4rem' }}>
                  Amazon Books Catalogue ({counts.amazon} Books)
                </h2>
                <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
                  56 total author listings available with nationwide shipping on Amazon Brand Store.
                </p>
                <div className="grid-2">
                  {amazon.map((item) => (
                    <article key={item.sku} className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <div style={{ maxWidth: '46ch' }}>
                        <span className="tag tag-gold" style={{ marginBottom: '0.4rem' }}>{item.exam}</span>
                        <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 800 }}>{item.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.description}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.45rem' }}>₹{item.price}</strong>
                        <button
                          type="button"
                          className="btn btn-navy btn-sm"
                          onClick={() => {
                            setOrderStatus(null);
                            setOrderItem(item);
                          }}
                        >
                          Enquire
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Native <dialog> Order Enquiry Modal */}
      <dialog ref={dialogRef} className="prime-dialog narrow" aria-labelledby="order-modal-title" onClose={() => setOrderItem(null)}>
        <div className="dialog-head">
          <h2 id="order-modal-title">Order / Enquire Study Material</h2>
          <button type="button" className="dialog-close" aria-label="Close order dialog" onClick={() => setOrderItem(null)}>
            <X size={18} />
          </button>
        </div>
        {orderItem && (
          <div className="dialog-body">
            <div style={{ marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border)' }}>
              <strong>{orderItem.title}</strong>
              <div style={{ fontSize: '0.88rem', color: 'var(--teal-600)', fontWeight: 700 }}>
                ₹{orderItem.price} each
              </div>
            </div>
            <form onSubmit={submitOrder} style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="field">
                <label htmlFor="ord-name">Your Full Name *</label>
                <input id="ord-name" required value={custName} onChange={(e) => setCustName(e.target.value)} placeholder="Parent / Student name" />
              </div>
              <div className="field">
                <label htmlFor="ord-phone">Mobile / WhatsApp Number *</label>
                <input id="ord-phone" type="tel" required value={custPhone} onChange={(e) => setCustPhone(e.target.value)} placeholder="10-digit number" />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="ord-city">City / State</label>
                  <input id="ord-city" value={custCity} onChange={(e) => setCustCity(e.target.value)} placeholder="e.g. Gwalior, MP" />
                </div>
                <div className="field">
                  <label htmlFor="ord-qty">Quantity</label>
                  <input id="ord-qty" type="number" min="1" max="50" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
                </div>
              </div>
              {orderStatus && (
                <div className={`status-box ${orderStatus.type}`}>
                  {orderStatus.type === 'success' && <CheckCircle2 size={18} style={{ flexShrink: 0 }} />}
                  <span>{orderStatus.text}</span>
                </div>
              )}
              <button type="submit" className="btn btn-gold">
                Submit Order Enquiry (₹{(orderItem.price || 0) * Math.max(1, qty)})
              </button>
            </form>
          </div>
        )}
      </dialog>
    </>
  );
}
