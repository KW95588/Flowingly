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
            Customer workflows
            <br />
            world-class customer experiences.
          </h2>
          <p>
            Automate your processes to elevate your customer service and reduce
            error occurence. Empower your team to be proactive in resolving
            customer issues, rather than tying up their time with menial tasks.
          </p>
        </div>
        <img src="img-2.png" alt="Process Automation" />
      </section>
    </main>
  );
}
