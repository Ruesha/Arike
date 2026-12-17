import Product from "./Product";

export default function ProductSection({ id, title, intro, items, columns = 3, tinted = false }) {
  return (
    <section id={id} className={tinted ? "grainbg" : undefined}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{intro}</p>
        <div className={`grid g${columns}`}>
          {items.map((p) => <Product key={p.name} {...p} />)}
        </div>
      </div>
    </section>
  );
}
