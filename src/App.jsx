import { useState } from "react";
import Header from "./components/ui/Header";
import Button from "./components/ui/Button";
import Counter from "./components/ui/Counter";
import TextField from "./components/ui/TextField";
import NumberField from "./components/ui/NumberField";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);

  return (
    <div className="min-h-dvh bg-gray-300 text-gray-900 p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold">React Basics: Mini Build</h1>
        <Header
          title="React Basics: Mini Build"
          subtitle="JSX + props"
          tag="Beta"
        />
      </div>

      <Counter initialCount={1} />

      {/* create text field and number field */}
      <TextField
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
      />
    </div>
  );
}

export default App;
