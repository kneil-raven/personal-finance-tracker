import { useState, useEffect } from "react";
import Button from "./ui/Button";

export default function CategoryList({ items, onRemove }) {
  const [showBanner, setShowBanner] = useState(false); //banner is not visible

  useEffect(() => {
    if (items.length > 5) {
      setShowBanner(true); // display banner if greater than 5 again
    }
  }, [items.length]);

  if (items.length === 0) {
    return <p className="text-gray-700">No categories available.</p>;
  }

  return (
    <div className="space-y-4">
      {/* Banner when categories exceed 5 */}
      {items.length > 5 && showBanner && (
        <div className="rounded-lg bg-yellow-100 text-yellow-800 px-3 py-2">
          {" "}
          <span>!! Consider merging some categories !! </span>
          <button
            onClick={() => setShowBanner(false)}
            className="ml-3 text-yellow-700"
          >
            ✖
          </button>
        </div>
      )}

      {/* Categories */}
      <ul>
        {items.map((categories) => (
          <li
            key={categories.id}
            className="flex flex-items justify-between"
          >
            <span>{categories.label}</span>
            <Button onClick={() => onRemove(categories.id)}>Remove</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
