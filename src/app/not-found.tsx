import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-slate-600">This page could not be found.</p>
      <Link href="/" className="text-blue-500 hover:underline">
        Go back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;