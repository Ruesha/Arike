import MagneticButton from "./MagneticButton";

export default function Testimonial() {
  return (
    <section>
      <div className="wrap">
        <blockquote>“Where did you get that?”<br />Now you know.</blockquote>
        <p style={{ textAlign: "center", marginTop: 28 }}>Customer photos and words will appear here.</p>
        <div className="cta" style={{ justifyContent: "center", marginTop: 36 }}>
          <MagneticButton>Order on WhatsApp</MagneticButton>
        </div>
      </div>
    </section>
  );
}
