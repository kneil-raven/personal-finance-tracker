import { useState } from "react";
import Button from "./Button";

export default function Counter({ initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);
  const minValue = 0;

  return (
    <div className="flex items-center gap-3">
      {/* Decrement Button */}
      <Button
        onClick={() => setCount((c) => c - 1)}
        disabled={count <= minValue}
      >
        -
      </Button>

      {/* Display Count */}
      <span className="w-10 text-center font-mono">{count}</span>

      {/* Increment Button */}
      <Button onClick={() => setCount((c) => c + 1)}>+</Button>
    </div>
  );
}

/*
    <div className="flex items-center gap-3">
      <Button onClick={() => setCount(c => c - 1)}>-</Button>
      <span className="w-10 text-center font-mono">{count}</span>
      <Button onClick={() => setCount(c => c + 1)}>+</Button>
      <Button onClick={() => setCount(initial)}>Reset</Button>
    </div>
  );
*/
