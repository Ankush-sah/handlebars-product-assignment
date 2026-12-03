import React, { useEffect, useMemo, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register the custom helper before the component renders.
Handlebars.registerHelper("formatCurrency", function (price) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) {
    return "$0.00";
  }

  return `$${amount.toFixed(2)}`;
});

// Keep the Handlebars template separate and compile it once.
const productTemplate = Handlebars.compile(`
  <article class="product-card">
    <div class="product-card__top">
      <span class="product-card__eyebrow">PRODUCT DETAILS</span>
      <span class="product-card__id">#{{id}}</span>
    </div>

    <h2 class="product-card__title">{{title}}</h2>

    <p class="product-card__price">{{formatCurrency price}}</p>

    <p class="product-card__discount">
      Discount: <strong>{{discountPercentage}}%</strong>
    </p>

    <div class="product-card__divider"></div>

    <h3 class="product-card__tags-heading">Product tags</h3>
    <div class="product-card__tags">
      {{#each tags}}
        <span class="{{#if @first}}tag tag--first{{else}}tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>
  </article>
`);

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        const response = await fetch("https://dummyjson.com/products/1", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading the product.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, []);

  // Do not compile or render product data until the API request finishes.
  const renderedProduct = useMemo(() => {
    if (!product) {
      return "";
    }

    return productTemplate(product);
  }, [product]);

  return (
    <main className="page">
      <header className="page__header">
        <p className="page__label">REACT + HANDLEBARS</p>
        <h1>Product Preview</h1>
        <p className="page__description">
          Product information fetched from the DummyJSON API.
        </p>
      </header>

      {loading && (
        <section className="message-card" aria-live="polite">
          <span className="loader" aria-hidden="true"></span>
          <p>Loading product...</p>
        </section>
      )}

      {!loading && error && (
        <section className="message-card message-card--error" role="alert">
          <h2>Unable to load product</h2>
          <p>{error}</p>
          <button className="retry-button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </section>
      )}

      {!loading && !error && product && (
        <section
          className="product-output"
          aria-label="Fetched product"
          dangerouslySetInnerHTML={{ __html: renderedProduct }}
        />
      )}

      <footer className="page__footer">
        Data source: <span>dummyjson.com/products/1</span>
      </footer>
    </main>
  );
}

export default App;
