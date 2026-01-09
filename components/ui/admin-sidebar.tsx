"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    ),
  },
  {
    href: "/admin/customers",
    label: "Customers",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
    badge: "24",
  },
  {
    href: "/admin/appointments",
    label: "Appointments",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    ),
    badge: "5",
  },
  {
    href: "/admin/services",
    label: "Services",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    href: "/admin/invoicing",
    label: "Invoicing",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    ),
  },
];

const systemItems = [
  {
    href: "/admin/settings",
    label: "Settings",
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
];

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/admin") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-72'} bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 shadow-2xl min-h-[calc(100vh-73px)] transition-all duration-300 relative border-r border-slate-700/50`}>
      {/* Logo/Brand Section */}
      {!isCollapsed && (
        <div className="px-6 py-6 border-b border-slate-700/50 bg-slate-900/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-blue-400/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h2 className="text-white font-bold text-sm tracking-tight">HVAC Polar Bear</h2>
              <p className="text-slate-400 text-xs font-medium">Admin Portal</p>
            </div>
          </div>
        </div>
      )}
      
      {isCollapsed && (
        <div className="px-5 py-6 border-b border-slate-700/50 flex justify-center bg-slate-900/50">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-blue-400/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 bg-slate-800 border-2 border-slate-600 rounded-full p-1.5 hover:bg-blue-600 hover:border-blue-500 transition-all duration-200 z-10 shadow-lg hover:shadow-blue-500/50 group"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <svg
          className={`w-3.5 h-3.5 text-slate-300 group-hover:text-white transition-all duration-300 ${isCollapsed ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      {/* Navigation Section */}
      <nav className={`${isCollapsed ? 'px-3 py-6' : 'px-4 py-6'} space-y-1`}>
        {!isCollapsed && (
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Main Menu
          </p>
        )}
        
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-center ${isCollapsed ? 'justify-center px-3' : 'px-4'} py-3 rounded-xl transition-all duration-200 relative overflow-hidden ${
              isActive(item.href)
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-[1.02]"
                : "text-slate-300 hover:bg-slate-700/70 hover:text-white hover:scale-[1.01]"
            }`}
            title={item.label}
          >
            {isActive(item.href) && (
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent animate-pulse"></span>
            )}
            <svg className="w-5 h-5 shrink-0 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {item.icon}
            </svg>
            {!isCollapsed && (
              <>
                <span className="ml-3 font-medium relative z-10">{item.label}</span>
                {item.badge && !isActive(item.href) && (
                  <span className="ml-auto bg-slate-700 text-slate-300 text-xs font-semibold px-2 py-0.5 rounded-full group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    {item.badge}
                  </span>
                )}
                {isActive(item.href) && (
                  <span className="ml-auto flex items-center space-x-2">
                    {item.badge && (
                      <span className="bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <svg className="w-2 h-2 fill-current" viewBox="0 0 8 8">
                      <circle cx="4" cy="4" r="3" />
                    </svg>
                  </span>
                )}
              </>
            )}
            {isCollapsed && item.badge && (
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-lg">
                {item.badge}
              </span>
            )}
          </Link>
        ))}
        
        {!isCollapsed && (
          <div className="pt-6 pb-2">
            <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center">
              <span className="w-2 h-2 bg-slate-500 rounded-full mr-2"></span>
              System
            </p>
          </div>
        )}
        
        {isCollapsed && <div className="border-t border-slate-700/50 my-4"></div>}
        
        {systemItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-center ${isCollapsed ? 'justify-center px-3' : 'px-4'} py-3 rounded-xl transition-all duration-200 relative overflow-hidden ${
              isActive(item.href)
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-[1.02]"
                : "text-slate-300 hover:bg-slate-700/70 hover:text-white hover:scale-[1.01]"
            }`}
            title={item.label}
          >
            {isActive(item.href) && (
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent animate-pulse"></span>
            )}
            <svg className="w-5 h-5 shrink-0 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {item.icon}
            </svg>
            {!isCollapsed && (
              <>
                <span className="ml-3 font-medium relative z-10">{item.label}</span>
                {isActive(item.href) && (
                  <span className="ml-auto">
                    <svg className="w-2 h-2 fill-current" viewBox="0 0 8 8">
                      <circle cx="4" cy="4" r="3" />
                    </svg>
                  </span>
                )}
              </>
            )}
          </Link>
        ))}
      </nav>
      
      {/* User Section */}
      {!isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700/50 bg-slate-900/50">
          <div className="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-slate-700/50 transition-colors cursor-pointer group">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center ring-2 ring-emerald-400/20">
              <span className="text-white text-xs font-bold">AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Admin User</p>
              <p className="text-slate-400 text-xs truncate">admin@hvac.com</p>
            </div>
            <svg className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </div>
        </div>
      )}
      
      {isCollapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-slate-700/50 bg-slate-900/50 flex justify-center">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center ring-2 ring-emerald-400/20 cursor-pointer hover:ring-4 transition-all">
            <span className="text-white text-xs font-bold">AD</span>
          </div>
        </div>
      )}
    </aside>
  );
}
