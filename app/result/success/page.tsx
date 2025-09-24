import React from "react";
import Link from "next/link";

const SuccessResult = () => {
  return (
    <div className="mx-auto mt-10 max-w-3xl bg-amber-50 shadow-2xl rounded-2xl p-8 border border-amber-200 space-y-4">
      <h2 className="text-2xl font-bold text-amber-900">
        Gute Nachrichten — es lohnt sich!
      </h2>
      <p className="text-amber-800">
        Basierend auf Ihren Angaben scheint Ihr Dach gut geeignet zu sein. Eine
        Solaranlage könnte Ihre Stromkosten deutlich senken.
      </p>
      <ul className="list-disc list-inside text-amber-800 space-y-1">
        <li>Empfehlung: Holen Sie eine kostenlose Ertragssimulation an.</li>
        <li>Als nächster Schritt: Kontaktformular ausfüllen.</li>
      </ul>
      <Link
        href="/"
        className="inline-block mt-4 text-white bg-amber-500 hover:bg-amber-600 font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        ← Zurück
      </Link>
    </div>
  );
};

export default SuccessResult;
