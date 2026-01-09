export default function AdminFooter() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="py-4 text-center text-sm text-gray-600">
        <p>&copy; {new Date().getFullYear()} HVAC Polar Bear. All rights reserved.</p>
      </div>
    </footer>
  );
}
