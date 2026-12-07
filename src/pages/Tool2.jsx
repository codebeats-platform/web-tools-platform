import { useState } from "react";
import { Link } from "react-router-dom";

function Tool2() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-xl rounded-2xl border border-gray-800 bg-gray-900/60 p-8">
        <p className="text-sm font-medium text-indigo-400 mb-2">Schedule Demo</p>
        <h1 className="text-3xl font-semibold text-white mb-6">
          Book a Session
        </h1>

        {submitted ? (
          <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/40 p-5 text-white">
            <p className="mb-4">Thanks, {name}! Your demo request is noted.</p>
            <Link to="/" className="text-sm text-indigo-400 hover:underline">
              Back to Home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mohammad"
                className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-2.5 text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Confirm Schedule
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Tool2;