import { BrowserRouter, Routes, Route } from "react-router-dom";
import WorkItemListPage from "./pages/WorkItemListPage";
import WorkItemDetailsPage from "./pages/WorkItemDetailsPage";
import WorkItemFormPage from "./pages/WorkItemFormPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">

        {/* Navbar */}
        <header className="bg-blue-800 shadow-md px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex gap-2 text-white font-extrabold text-lg tracking-tight">
            <img src="/favicon.png" className="h-6 w-6"/> Work Item Manager
          </a>
          <a
            href="/items/new"
            className="text-white bg-white/15 hover:bg-white/25 border border-white/30 px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors"
          >
            + New Item
          </a>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<WorkItemListPage />} />
            <Route path="/items/new" element={<WorkItemFormPage />} />
            <Route path="/items/:id" element={<WorkItemDetailsPage />} />
            <Route path="/items/:id/edit" element={<WorkItemFormPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
