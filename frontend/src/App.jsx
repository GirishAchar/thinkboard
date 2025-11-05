import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";

const App = () => {
  return (
    <div className="relative min-h-screen w-full text-gray-100">
      {/* Base dark layer */}
      <div className="absolute inset-0 -z-20 bg-neutral-900" />

      {/* Fuchsia glow layer */}
      <div className="absolute inset-0 -z-10 bg-fuchsia-400 opacity-20 blur-[100px]" />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
