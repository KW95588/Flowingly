// Uses the same styles as Product
import PageNav from "../components/PageNav";
import styles from "./Solutions.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />

      <section>
        <div>
          <h2>
            Find the pricing plan
            <br />
            that works for you
          </h2>
          <p>
            Join more than 100,000 other users transforming processes with
            Flowingly..
          </p>
        </div>
        <img src="img-1.png" alt="pricing plan overview" />
      </section>
    </main>
  );
}
