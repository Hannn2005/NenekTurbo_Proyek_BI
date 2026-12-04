import { NavLink, Outlet } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Overview", end: true },
  { to: "/genre", label: "Genre" },
  { to: "/network", label: "Influence Network" },
  { to: "/rankings", label: "Rankings" },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Nenek Turbo Dashboard</h1>
            <p className="text-sm text-slate-500">Music Influence Industry</p>
            <p className="text-sm text-slate-500">VAST Challenge 2025 MC1 Dataset</p>
          </div>
          <nav className="flex gap-1 rounded-lg bg-slate-200 p-1">
            {LINKS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm ${isActive ? "bg-white font-semibold shadow" : "text-slate-600 hover:bg-slate-100"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>
        <Outlet />
      </div>
    </div>
  );
}
