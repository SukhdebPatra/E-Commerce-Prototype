import React from "react";

export default function ClickCounter({ count, increment ,}) {
  return (
    <div>
      ClickCounter {count} 
      <button onClick={increment}>Click me</button>
    </div>
  );
}
