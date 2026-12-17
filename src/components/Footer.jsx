import Mark from "./Mark";
import WaLink from "./WaLink";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="row">
          <div>
            <a className="logo" href="#home"><Mark /><span><b>ÀRÍKÉ</b></span></a>
            <p>Pampered on Sight.<br />Lagos, Nigeria. Nationwide delivery.</p>
          </div>
          <div>
            <p>
              <a href="https://www.instagram.com/shoparike" target="_blank" rel="noopener noreferrer">Instagram</a><br />
              <a href="https://www.tiktok.com/@_shoparike" target="_blank" rel="noopener noreferrer">TikTok</a><br />
              <WaLink msg="Hi ÀRÍKÉ!">WhatsApp</WaLink>
            </p>
            <p>Hours: orders via WhatsApp</p>
          </div>
        </div>
        <p style={{ marginTop: 40, fontSize: ".8rem" }}>
          A world where every woman feels pampered on sight — in Adire fabrics and made-to-order clothing made for her.
        </p>
      </div>
    </footer>
  );
}
