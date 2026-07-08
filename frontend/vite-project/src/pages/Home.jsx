import { useState } from "react";

import { addUser } from "../services/userService";

function Home() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const handleSubmit = async () => {

    const userData = {
      name,
      email
    };

    await addUser(userData);

    alert("User Added");

    setName("");

    setEmail("");

  };

  return (

    <div>

      <h1>User Form</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit
      </button>

    </div>

  );
}

export default Home;