const FAQS = [
  ["Is clothing pre-order?", "No. Clothing is made-to-order: you pay first, then your piece is cut and made for your measurements."],
  ["Can I buy fabric without clothing?", "Yes. Fabrics are sold on their own by length, for your tailor or as gifts."],
  ["I don’t know how to measure.", "Message us on WhatsApp. We’re happy to guide you."],
];

export default function DeliveryFaqs() {
  return (
    <section id="delivery" className="grainbg">
      <div className="wrap two">
        <div>
          <h2>Delivery</h2>
          <p>Nationwide delivery across Nigeria. Delivery fee and timeline are confirmed per location when you order.</p>
          <p>Clothing: you pay first, the piece is made to order, then dispatched. Fabrics: dispatched as available.</p>
        </div>
        <div className="faq" id="faqs">
          <h2 style={{ marginBottom: 12 }}>FAQs</h2>
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
