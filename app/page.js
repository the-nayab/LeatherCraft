const products = [
  { id: "01", name: "Classic Bifold", category: "Bifold Wallets", material: "Textured leather", tone: "Cognac", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85", tag: "Bestseller" },
  { id: "02", name: "Slim Card Holder", category: "Card Holders", material: "Smooth leather", tone: "Espresso", image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=85", tag: "Everyday essential" },
  { id: "03", name: "Executive Long Wallet", category: "Long Wallets", material: "Fine-grain leather", tone: "Black", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85", tag: "Classic range" },
  { id: "04", name: "Heritage Fold", category: "Bifold Wallets", material: "Natural-look leather", tone: "Tan", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", tag: "New arrival" },
  { id: "05", name: "Compact Zip Wallet", category: "Compact Wallets", material: "Soft-touch leather", tone: "Dark brown", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", tag: "Compact design" },
  { id: "06", name: "Travel Card Case", category: "Card Holders", material: "Durable leather", tone: "Olive", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=85", tag: "Travel range" }
];

const categories = ["All pieces", "Bifold Wallets", "Card Holders", "Long Wallets", "Compact Wallets"];

function WhatsAppLink({ message = "Hello LeatherCraft, I would like to know more about your collection." } = {}) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  return (
    <main>
      <div className="announcement">CRAFTED FOR EVERYDAY. MADE TO BE KEPT. <span>ENQUIRIES OPEN</span></div>
      <header className="site-header">
        <a className="brand" href="#"><span className="brand-mark">L</span><span>LEATHER<span className="brand-light">CRAFT</span><small>GOODS WITH CHARACTER</small></span></a>
        <nav><a href="#collection">Collection</a><a href="#story">Our Story</a><a href="#capabilities">Capabilities</a></nav>
        <a className="header-cta" href={WhatsAppLink() } target="_blank" rel="noreferrer">Enquire <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> THE LEATHER GOODS EDIT</p>
          <h1>Made for the<br/><em>everyday.</em><br/>Built to last.</h1>
          <p className="hero-text">Considered forms. Honest materials. Everyday essentials with a little more character.</p>
          <div className="hero-actions"><a className="button button-dark" href="#collection">Explore collection <span>↘</span></a><a className="text-link" href="#story">Discover LeatherCraft <span>→</span></a></div>
          <div className="hero-note"><span>01 / 03</span><span>WALLETS · CARD CASES · CUSTOM ORDERS</span></div>
        </div>
        <div className="hero-image">
          <div className="hero-image-overlay"></div>
          <div className="image-caption"><span>THE SIGNATURE SERIES</span><b>Form follows function.</b></div>
          <div className="vertical-label">LEATHERCRAFT — EST. FOR EVERYDAY</div>
        </div>
      </section>

      <section className="intro-strip">
        <p>DESIGNED WITH PURPOSE</p><p>MADE FOR DAILY RITUALS</p><p>RETAIL & BULK ENQUIRIES</p>
      </section>

      <section className="collection section" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTION / 2026</p><h2>Objects of <em>everyday</em> use.</h2></div>
          <p className="section-desc">A considered selection of wallets and small leather goods. Find a style that feels like yours.</p>
        </div>
        <div className="category-row">{categories.map((category, i) => <span className={i === 0 ? "category active" : "category"} key={category}>{category}</span>)}</div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={`${product.name} leather wallet product sample`} />
                <span className="product-tag">{product.tag}</span>
                <a className="quick-enquire" href={WhatsAppLink(`Hello LeatherCraft, I am interested in the ${product.name}. Please share details and availability.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name}`}>↗</a>
              </div>
              <div className="product-meta"><span>{product.category}</span><span>LC / {product.id}</span></div>
              <div className="product-title-row"><h3>{product.name}</h3><span className="no-price">Enquire</span></div>
              <p className="product-detail">{product.material} <i>·</i> {product.tone}</p>
            </article>
          ))}
        </div>
        <div className="collection-bottom"><span>SHOWING A SELECTION OF OUR COLLECTION</span><a href={WhatsAppLink("Hello LeatherCraft, please share your complete product catalogue.")} target="_blank" rel="noreferrer">Request full catalogue <b>↗</b></a></div>
      </section>

      <section className="story section" id="story">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=85" alt="Craft and material inspiration" /></div>
        <div className="story-copy"><p className="eyebrow">A LITTLE ABOUT US</p><h2>Good design is<br/>in the <em>details.</em></h2><p>LeatherCraft is a concept catalogue for a leather goods maker. We believe useful objects should feel considered, work beautifully and become part of everyday life.</p><p className="small-note">This demo story will be replaced with the owner's real company history, experience and manufacturing story.</p><a className="text-link" href="#contact">Get to know us <span>→</span></a></div>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="capabilities-heading"><p className="eyebrow">WORK WITH US</p><h2>From a single piece<br/>to a <em>larger vision.</em></h2><p>Looking for a product partner? Connect with us for retail enquiries, bulk requirements and custom development conversations.</p></div>
        <div className="capability-list"><div><span>01</span><b>Curated product range</b><small>Explore styles for everyday use.</small></div><div><span>02</span><b>Bulk & wholesale enquiries</b><small>Discuss quantities and requirements.</small></div><div><span>03</span><b>Custom conversations</b><small>Share your idea with our team.</small></div></div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">LET'S START A CONVERSATION</p><h2>Have something<br/>in <em>mind?</em></h2><p>Tell us what you're looking for. We'll be happy to help with product details and enquiries.</p>
        <a className="button button-light" href={WhatsAppLink()} target="_blank" rel="noreferrer">Start an enquiry <span>↗</span></a>
        <small>Demo contact details will be replaced after owner approval.</small>
      </section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">L</span><span>LEATHER<span className="brand-light">CRAFT</span><small>GOODS WITH CHARACTER</small></span></a><span>© 2026 LEATHERCRAFT — DEMO CONCEPT</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
