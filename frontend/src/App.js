import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/hello`)
      .then(res => setMessage(res.data))
      .catch(err => console.error(err));
  }, []);

  return <div>
    <h1>React Frontend</h1>
    <p>{message}</p>
  </div>;
}

export default App;

