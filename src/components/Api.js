import React, { useState } from "react";
import axios from "axios";

function Axios() {
  const [data, setData] = useState("");
  const [imageSrc, setImageSrc] = useState("");

  async function tapme() {
    try {
      const userResult = await axios.get("https://api.github.com/users/Monikkkkaa");
      console.log(userResult.data, "<=====");
      setData(userResult.data.login);
      setImageSrc(userResult.data.avatar_url);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  return (
    <div className="axios-container">
      <p>ID: {data}</p>
      {imageSrc && <img src={imageSrc} alt="Avatar" />}
      <button onClick={tapme}>Click</button>
    </div>
  );
}

export default Axios;
