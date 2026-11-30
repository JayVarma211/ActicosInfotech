import Icon from "./Icon.jsx";
import { products } from "../data.js";

export default function Products() {
  return (
    <section className="section products" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">The suite</p>
            <h2 className="section-title" id="products-title">
              One platform.<br />Native AI <em>everywhere</em>.
            </h2>
          </div>
          <p className="section-lede">Every tool is built in-house and shares one intelligence layer, one data model and one operational brain. Nothing is a connector tax.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <a className="product" href="#demo" key={product.id}>
              <span className="product-ico"><Icon name={product.icon} /></span>
              <Icon name="up" className="ico arrow" />
              <h3>{product.title}</h3>
              <p>{product.body}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
