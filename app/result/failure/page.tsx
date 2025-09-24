import React from "react";
import Link from "next/link";

const FailureResult = () => {
  return (
    <div className="mx-auto mt-10 max-w-3xl bg-amber-50 shadow-2xl rounded-2xl p-8 border border-amber-200 space-y-4">
      <h2 className="text-2xl font-bold text-amber-900">
        Leider scheint es nicht optimal
      </h2>
      <p className="text-amber-800">
        Mit den aktuellen Angaben sieht es so aus, als ob sich eine Solaranlage
        weniger rentieren könnte — das kann an Ausrichtung, Alter oder niedrigem
        Verbrauch liegen.
      </p>
      <p className="text-amber-800">
        Dennoch lohnt sich manchmal eine genauere Simulation. Sie können unser
        Kontaktformular verwenden, um eine kostenlose Analyse anzufordern.
      </p>
      <Link
        href="/"
        className="inline-block mt-4 text-white bg-amber-500 hover:bg-amber-600 font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        ← Zurück
      </Link>
    </div>
  );
};

export default FailureResult;
