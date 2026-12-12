import { sizes } from "@/lib/stock";
import SizeForm from "./SizeForm";

export default function Page() {
  const product = sizes[0];

  return (
    <main>
      <div className="photo" role="img" aria-label="Nike Pegasus 43 in Black/White-Volt, side view">
        Product photo
      </div>

      <section className="price">
        <div className="price-line">
          <h1>{product.product_name}</h1>
          <span>${product.price.toFixed(0)}</span>
        </div>
        <p className="colorway">{product.colorway}</p>
      </section>

      <section>
        <SizeForm sizes={sizes} />
      </section>

      <section className="tech">
        <h2>Built for Daily Miles</h2>
        <p>Spec values are placeholders until the product team confirms them.</p>
        <dl>
          <dt>Cushioning</dt><dd>TBC</dd>
          <dt>Drop</dt><dd>TBC</dd>
          <dt>Weight</dt><dd>TBC</dd>
          <dt>Stack height</dt><dd>TBC</dd>
          <dt>Best for</dt><dd>TBC</dd>
          <dt>Style code</dt><dd>{product.style_code}</dd>
        </dl>
      </section>

      <section className="reviews">
        <h2>Reviews</h2>
        <p>Review content to come.</p>
        <button type="button" className="secondary">See All Reviews</button>
      </section>
    </main>
  );
}
