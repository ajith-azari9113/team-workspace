"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Dashboard" },
    { href: "/projects", label: "Projects" },
    { href: "/tasks", label: "Tasks" },
    { href: "/team", label: "Team" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-slate-100 p-6">
      <h1 className="text-xl font-bold mb-8">Team Workspace</h1>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          console.log('pathname', pathname);
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                isActive
                  ? "text-blue-400 font-semibold"
                  : "text-slate-100 hover:text-blue-400"
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};