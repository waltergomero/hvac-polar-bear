'use client'

import Link from "next/link";
import { handleSignOut } from "@/actions/userAuthActions";
import { useSession } from "next-auth/react";

export default function AdminHeader() {
  const { data: session } = useSession();
  const firstName = session?.user?.name?.split(' ')[0] || 'User';
  
  const onSignOut = async () => {
    await handleSignOut();
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-700">Welcome, {firstName}</span>
          <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
            Back to Site
          </Link>
          <button onClick={onSignOut} className="text-sm text-red-600 hover:text-red-700 cursor-pointer">
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
