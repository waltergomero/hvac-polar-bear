import Link from "next/link";

export default function AdminHeader() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
            Back to Site
          </Link>
          <button className="text-sm text-gray-600 hover:text-gray-900">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
