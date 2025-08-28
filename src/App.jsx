import { useState } from "react";
import Header from "./components/ui/Header";
// import Counter from "./components/ui/Counter";
import TextField from "./components/ui/TextField";
// import NumberField from "./components/ui/NumberField";
import "./App.css";
import Button from "./components/ui/Button";
import CategoryList from "./components/CategoryList";
import Card from "./components/ui/Card";

function App() {
  // const [name, setName] = useState("");
  // const [age, setAge] = useState(0);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  // Function to add a new category (handleAdd())
  function addNewCategory() {
    if (newCategory.trim() === "") return;
    const newCat = {
      id: Date.now(),
      label: newCategory,
    };

    setCategories([...categories, newCat]);
    setNewCategory("");
  }

  // Function to remove a category
  function removeCategory(id) {
    setCategories(categories.filter((cat) => cat.id !== id));
  }

  return (
    <div className="min-h-dvh bg-gray-300 text-gray-900 p-6">
      {/* <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold">React Basics: Mini Build</h1>
        <Header
          title="React Basics: Mini Build"
          subtitle="JSX + props"
          tag="Beta"
        />
      </div> */}

      {/* Counter */}
      {/* <Counter initialCount={1} /> */}

      {/* create text field and number field */}
      {/* <TextField
        label="Your Name"
        value={name}
        onChange={setName}
        placeholder="Type here..."
      />
      <NumberField
        label='Amount'
        value={age}
        onChange={setAge}
        placeholder='Enter amount...'
      /> */}

      {/* Test Card component */}
      <Card>
        <Header title="Lists">{/* content */}</Header>
      </Card>

      {/* Parent for CategoryList Component */}
      <div className="min-h-dvh bg-gray-50">
        <Header title="Immutable Updates" />
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <TextField
              label="New Category"
              value={newCategory}
              onChange={setNewCategory}
              placeholder="Add a category..."
            />
            <Button onClick={addNewCategory}>Add</Button>
          </div>
        </div>

        {/* Category List without card component */}
        <CategoryList items={categories} onRemove={removeCategory} />
      </div>
    </div>
  );
}

export default App;
