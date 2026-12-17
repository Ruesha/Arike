import Mark from "./Mark";
import WaLink from "./WaLink";

const LINKS = [
  ["Shop", "#shop"], ["About", "#about"], ["How to order", "#order"],
  ["Delivery", "#delivery"], ["FAQs", "#faqs"], ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label="ÀRÍKÉ home">
          <Mark />
          <span><b>ÀRÍKÉ</b><small>FASHION BRAND</small></span>
        </a>
        <nav aria-label="Main">
          {LINKS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <WaLink className="btn sm">Order on WhatsApp</WaLink>
      </div>
    </header>
  );
}
