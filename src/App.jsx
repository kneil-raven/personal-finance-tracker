import Header from "./components/ui/Header";
import "./App.css";

function App() {
  return (
    <div className="min-h-dvh bg-gray-300 text-gray-900 p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold">React Basics: Mini Build</h1>
        <Header
          title="React Basics: Mini Build"
          subtitle="JSX + props"
          tag='Beta'
        />
      </div>
    </div>
  );
}

export default App;
