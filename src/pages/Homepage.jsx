import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";
import styles from "./Homepage.module.css";

export default function Homepage() {
  return (
    <main className={styles.homepage}>
      <PageNav />

      <section>
        <h1>
          Capture, Map
          <br />
          Automate,Improve
        </h1>
        <h2>
          AI-powered SOPs and process maps, forms and workflows in one platform.
          Built for councils and business teams who want less paperwork and more
          progress.
        </h2>
        <Link to="/UploadData" className="cta">
          Start Uploading new Data
        </Link>
      </section>
    </main>
  );
}
