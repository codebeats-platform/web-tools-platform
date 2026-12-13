import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import Home from "./pages/Home";
import Tool1 from "./pages/Tool1";
import Tool2 from "./pages/Tool2";
import Invitation from "./pages/Invitation";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="z-30 mt-4 w-full">
        {/* <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between rounded-2xl border border-gray-800 bg-gray-900/90 px-4">
            <Link to="/" className="inline-flex items-center gap-2 font-semibold text-white">
              <img src="/images/logo.png" alt="Logo" width="32" height="32" />
              <span>Open PRO</span>
            </Link>

            <nav className="flex items-center gap-5 text-sm text-gray-300">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-lg bg-indigo-600 px-3.5 py-1.5 font-medium text-white hover:bg-indigo-500"
                    : "rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-1.5 font-medium text-gray-300 hover:bg-gray-700"
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/tool1"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-lg bg-indigo-600 px-3.5 py-1.5 font-medium text-white hover:bg-indigo-500"
                    : "rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-1.5 font-medium text-gray-300 hover:bg-gray-700"
                }
              >
                Tool1
              </NavLink>

              <NavLink
                to="/tool2"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-lg bg-indigo-600 px-3.5 py-1.5 font-medium text-white hover:bg-indigo-500"
                    : "rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-1.5 font-medium text-gray-300 hover:bg-gray-700"
                }
              >
                Tool2
              </NavLink>
            </nav>
          </div>
        </div> */}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800/80 bg-gray-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 text-sm text-indigo-200/65">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Logo" width="24" height="24" />
            <span>CodeBeats &#169;</span>
          </div>
          {/* <div className="flex gap-6">
            <a href="#study" className="hover:text-indigo-400">Study</a>
            <a href="#work" className="hover:text-indigo-400">Work</a>
            <a href="#life" className="hover:text-indigo-400">Life</a>
          </div> */}
        </div>
      </footer>
      
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/tool1" element={<MainLayout><Tool1 /></MainLayout>} />
        <Route path="/tool2" element={<MainLayout><Tool2 /></MainLayout>} />
        <Route path="/invitations/:name" element={<Invitation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;