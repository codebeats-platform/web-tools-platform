import { Link } from "react-router-dom";

function Tool1() {
  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-4xl rounded-2xl border border-gray-800 bg-gray-900/60 p-8 text-center">
        <p className="text-sm font-medium text-indigo-400 mb-2">About Us</p>
        <h1 className="text-3xl font-semibold text-white md:text-4xl mb-4">
          About Open PRO
        </h1>
        <p className="text-indigo-200/70 mb-8">
          We build fast, clean tools that help product teams ship better work.
        </p>
        <Link
          to="/"
          className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default Tool1;