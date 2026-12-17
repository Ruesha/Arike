const STEPS = [
  ["Choose", "Pick a clothing piece and your colour."],
  ["Send measurements", "Not sure how to measure? We’ll guide you on WhatsApp."],
  ["Pay first", "We confirm your timeline and delivery fee."],
  ["Made for you", "We cut, finish and dispatch your piece."],
];

export default function HowItWorks() {
  return (
    <section id="order" className="dark" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>How made-to-order works</h2>
        <ol className="steps">
          {STEPS.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
