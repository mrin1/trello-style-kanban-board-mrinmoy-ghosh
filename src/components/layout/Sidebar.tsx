"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Settings,
  Plus,
  Database,
  Activity,
  FolderDot,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useKanbanStore } from "@/store/useKanbanStore";

export function Sidebar() {
  const pathname = usePathname();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const boards = useKanbanStore((state) => state.boards);
  const openModal = useKanbanStore((state) => state.openModal);

  const sidebarItems = [
    {
      title: "Overview",
      items: [{ name: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
    },
    {
      title: "Your Workspace",
      items: [
        { name: "Team Members", href: "/dashboard/members", icon: Users },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
      ],
    },
    {
      title: "My Boards",
      action: {
        icon: Plus,
        onClick: () => {
          openModal("CREATE", "");
          setIsMobileOpen(false);
        },
      },
      items: boards.map((board) => ({
        name: board.title,
        href: `/dashboard/board/${board.id}`,
        icon: FolderDot,
      })),
    },
  ];

  return (
    <>
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#090E17] border border-white/10 rounded-lg text-slate-300 hover:text-white shadow-xl"
      >
        <Menu className="w-6 h-6" />
      </button>

      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 lg:top-16 left-0 h-screen lg:h-[calc(100vh-4rem)] w-64 flex-shrink-0 flex flex-col border-r border-white/5 bg-[#090E17]/95 lg:bg-[#090E17]/50 backdrop-blur-3xl font-sans z-50 lg:z-10 transition-transform duration-300 ease-in-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex justify-end p-4 lg:hidden pb-0">
          <button
            onClick={() => setIsMobileOpen(false)}
            className="text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="absolute top-0 left-[-50%] w-full h-64 bg-emerald-500/5 blur-[80px] pointer-events-none rounded-full" />

        <div className="flex-1 overflow-y-auto py-8 px-4 customized-scrollbar relative z-10">
          {sidebarItems.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-8">
              <div className="flex items-center justify-between mb-3 px-3">
                <h4 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
                  {section.title}
                </h4>

                {section.action && (
                  <button
                    onClick={section.action.onClick}
                    className="text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 p-1.5 rounded-md transition-all duration-300 shadow-sm"
                  >
                    <section.action.icon className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <ul className="space-y-1.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 group relative overflow-hidden",
                          isActive
                            ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                            : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent",
                        )}
                      >
                        {isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-emerald-400 rounded-r-full" />
                        )}

                        <Icon
                          className={cn(
                            "h-4 w-4 transition-transform duration-300 group-hover:scale-110",
                            isActive
                              ? "text-emerald-400"
                              : "text-slate-500 group-hover:text-slate-300",
                          )}
                        />
                        <span className="line-clamp-1">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}

                {section.items.length === 0 && (
                  <p className="text-xs text-slate-600 px-3 py-2 italic">
                    No boards yet.
                  </p>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="p-4 relative z-10 mt-auto">
          <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex items-start gap-3">
              <div className="mt-0.5 p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <Database className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-200 mb-0.5 flex items-center gap-1.5">
                  Next.js + Supabase
                </h5>
                <p className="text-[10px] text-slate-500 font-medium leading-tight mb-3">
                  Real-time connection active.
                </p>
              </div>
            </div>

            <div className="w-full flex items-center justify-between text-[10px] font-bold px-3 py-1.5 bg-black/40 rounded-lg border border-white/5">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-emerald-500" /> Boards Loaded
              </span>
              <span className="text-emerald-400">{boards.length}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
