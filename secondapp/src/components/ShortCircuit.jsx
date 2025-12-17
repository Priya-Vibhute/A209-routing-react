import React, { useState } from "react";

function ShortCircuit() {
  const [a, setA] = useState("");
  const [b, setB] = useState(3);
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      {a && <p>Value of a is {a}</p>}
      {b || <p> Value of b is {b}</p>}

      <hr />

      {loggedIn && <p>You are logged In</p>}
      <button onClick={() => setLoggedIn(!loggedIn)}>Click</button>
      {loggedIn || <p>You are logged Out</p>}

      <hr />

      {loggedIn ? <h1>You are logged In</h1> : <h1>You are logged Out</h1>}
      
    </div>
  );
}

export default ShortCircuit;
