import "./App.css";
import logo from "./assets/logo.png";
import bottle from "./assets/bottle.jpeg";
import label from "./assets/label.jpeg";

export default function App() {
  return (
    <div className="app">

      <header className="hero">

          <img
              src={logo}
              alt="The Judge Bitters Logo"
              className="logo"
          />

          <div className="verified">
              ✓ VERIFIED PRODUCT
          </div>

          <h1>The Judge Bitters</h1>

          <h3>
              Ziegler-Ama Enterprises Nigeria Limited
          </h3>

          <p className="tagline">
              "Our Own Bitters"
          </p>

          <p className="sub">
              The Power of African Herbs in a Bottle
          </p>

      </header>
      <section className="productImage">

          <img
              src={bottle}
              alt="The Judge Bitters Bottle"
          />

      </section>
      <section className="labelCard">

          <img
              src={label}
              alt="Official Product Label"
          />

      </section>

      <section className="card">

        <h2>Product Information</h2>

        <div className="row">
          <span>Product Name</span>
          <strong>The Judge Bitters</strong>
        </div>

        <div className="row">
          <span>Volume</span>
          <strong>200ml</strong>
        </div>

        <div className="row">
          <span>Alcohol</span>
          <strong>15%</strong>
        </div>

        <div className="row">
          <span>Company Number</span>
          <a href="tel:+2348063704903">
            +234 806 370 4903
          </a>
        </div>

        <div className="row">
          <span>Batch No.</span>
          <strong>202610ZG-AMA</strong>
        </div>

        <div className="row">
          <span>Manufacturing Date</span>
          <strong>30.10.2026</strong>
        </div>

        <div className="row">
          <span>NAFDAC No.</span>
          <strong>A8-008L</strong>
        </div>

        <div className="row">
          <span>Country</span>
          <strong>Ghana</strong>
        </div>

        <div className="row">
          <span>Email</span>

          <a href="mailto:info@zieglerama.com">
            info@zieglerama.com
          </a>
        </div>

        <div className="row">
          <span>Website</span>

          <a
            href="https://ziegleramagroup.com"
            target="_blank"
            rel="noreferrer"
          >
            ziegleramagroup.com
          </a>
        </div>

      </section>

      <section className="card">

        <h2>Company Information</h2>

        <p><strong>Produced By</strong><br />
        Ziegler-Ama Enterprises Nigeria Limited</p>

        <p><strong>Bottled By</strong><br />
        Dorana Nigeria Limited</p>

        <p><strong>Address</strong><br />
        Plot 3115A New Road,<br />
        Eko Akete,<br />
        Amuwo-Odofin
        </p>

      </section>

      <section className="card">

        <h2>Ingredients</h2>

        <div className="tags">
          <span>Ginseng</span>
          <span>African Mahogany</span>
          <span>Ginger</span>
          <span>Ethanol</span>
          <span>Water</span>
        </div>

      </section>

      <section className="warning">

        <h2>⚠ Caution</h2>

        <p>
          Not recommended for pregnant women,
          children below 18 years and lactating mothers.
        </p>

      </section>

      <section className="storage">

        <h2>Storage</h2>

        <p>Store in a cool and dry place.</p>

      </section>

    </div>
  );
}