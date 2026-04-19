"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [number, setNumber] = useState(0);

  const fetchNumber = async () => {
    const res = await fetch("/api/number");
    const data = await res.json();
    setNumber(data.number);
  };

  const increment = async () => {
    const res = await fetch("/api/increment", {
      method: "POST",
    });
    const data = await res.json();
    setNumber(data.number);
  };

  useEffect(() => {
    fetchNumber();
  }, []);

  return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h1>{number}</h1>
        <button onClick={increment}>Increment</button>
      </div>
  );
}