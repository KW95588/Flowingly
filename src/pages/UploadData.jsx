//import { useEffect, useState } from "react";
import { useState } from "react";
import Spinner from "../Components/Spinner";
import Button from "../components/Button";
import PageNav from "../components/PageNav";

import styles from "./UploadData.module.css";

const BASE_URL = "http://localhost:5194/api/";

export default function UploadData() {
  // PRE-FILL FOR DEV PURPOSES
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);

  //const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault(); // Stop page reload
    setResponse("");
    setIsLoadingData(true); // Set loading state to true when submission starts
    if (!message.trim()) {
      alert("Please enter a message.");
      setIsLoadingData(false);
      return;
    }
    try {
      const response = await fetch(`${BASE_URL}DataImport/import`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "content-type": "application/json",
        },

        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        const result = await response.json();
        setResponse(result);
        setMessage(""); // Clear the textarea after successful submission
        console.log("Success:", result);
        alert(`Success ` + JSON.stringify(result));
      } else {
        // Log the server's specific error message to help debug validation
        const errorData = await response.json();
        console.error("Server validation error:", errorData);
        alert(`Error: ${response.statusText} ${errorData.message || ""}`);
        setResponse(`Error: ${response.statusText} ${errorData.message || ""}`);
      }
    } catch (error) {
      const errorData = await response.json();
      console.error("Error submitting form:", error);
      alert(`error submitting form: ${error.message}`);
      setResponse(`Error: ${response.statusText} ${errorData.message || ""}`);
    } finally {
      setIsLoadingData(false); // Set loading state to false after submission completes
    }
  };

  // useEffect(
  //   function () {
  //     //if (true) navigate("/app", { replace: true });
  //   },
  //   [message],
  // );

  if (isLoadingData) return <Spinner />;

  return (
    <main className={styles.uploadData}>
      <PageNav />

      <form className={styles.form} onSubmit={handleSubmit}>
        <dev>
          {response && <h3>PARSED OUTPUT</h3>}
          {response && <p>{JSON.stringify(response)}</p>}
        </dev>
        <div className={styles.row}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div>
          <Button type="primary">Upload</Button>
        </div>
      </form>
    </main>
  );
}
