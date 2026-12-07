import { useParams } from "react-router-dom";

function Invitation() {
  const { name } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-950 text-stone-100 p-6">
      <div className="w-full max-w-lg rounded-3xl border border-amber-500/30 bg-stone-900 p-10 text-center shadow-2xl">
        <p className="text-xs tracking-[0.25em] uppercase text-amber-400 mb-3">
          Wedding Invitation
        </p>
        <p className="text-stone-400 text-sm mb-2">Dear Guest,</p>
        <h1 className="text-4xl font-bold text-white mb-6">
          {decodeURIComponent(name)}
        </h1>
        <p className="text-stone-300 leading-relaxed mb-8">
          You are warmly invited to share our joy and celebrate with us on our special day.
        </p>
        <div className="border-t border-stone-800 pt-6 text-sm text-amber-300/90">
          Your presence is our greatest gift.
        </div>
      </div>
    </div>
  );
}

export default Invitation;