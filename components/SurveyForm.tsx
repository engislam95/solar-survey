"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

type FormState = {
  propertyType: string;
  directions: string[];
  roofAge: string;
  consumption: string;
  moreInterest: string;
  name?: string;
  email?: string;
  phone?: string;
};

const initialState: FormState = {
  propertyType: "",
  directions: [],
  roofAge: "",
  consumption: "",
  moreInterest: "",
};

const propertyOptions = [
  "Einfamilienhaus",
  "Mehrfamilienhaus",
  "Gewerbeimmobilie",
];
const directionOptions = ["Süd", "West", "Ost", "Nord", "Keine Angabe"];
const roofAgeOptions = [
  "Unter 5 Jahre",
  "5–15 Jahre",
  "Über 15 Jahre",
  "Keine Angabe",
];
const consumptionOptions = [
  "Unter 3.000 kWh",
  "3.000–5.000 kWh",
  "Über 5.000 kWh",
  "Keine Angabe",
];
const interestOptions = ["Ja", "Nein", "Weiß nicht"];

export const SurveyForm = () => {
  const [state, setState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const toggleDirection = (value: string) => {
    setState((prev) => {
      const exists = prev.directions.includes(value);
      return {
        ...prev,
        directions: exists
          ? prev.directions.filter((d) => d !== value)
          : [...prev.directions, value],
      };
    });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!state.propertyType) e.propertyType = "Pflichtfeld";
    if (state.directions.length === 0)
      e.directions = "Bitte mindestens eine Ausrichtung wählen";
    if (!state.roofAge) e.roofAge = "Pflichtfeld";
    if (!state.consumption) e.consumption = "Pflichtfeld";
    if (!state.moreInterest) e.moreInterest = "Pflichtfeld";
    if (state.email && !/^\S+@\S+\.\S+$/.test(state.email))
      e.email = "Ungültige E-Mail";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      const json = await res.json();
      if (res.ok && json.outcome) {
        router.push(`/result/${json.outcome}`);
      } else {
        alert("Fehler: " + (json.error || "Unbekannter Fehler"));
      }
    } catch {
      alert("Netzwerkfehler");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto -mt-12 bg-white shadow-2xl rounded-2xl p-8 space-y-6 w-full border border-amber-200"
    >
      {/* 1) Property Type */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-2">
          1) Welche Art von Immobilie besitzen Sie?
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {propertyOptions.map((opt) => (
            <label
              key={opt}
              className="flex items-center p-3 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
            >
              <input
                type="radio"
                name="propertyType"
                value={opt}
                checked={state.propertyType === opt}
                onChange={() =>
                  setState((prev) => ({ ...prev, propertyType: opt }))
                }
                className="w-5 h-5 text-amber-600 border-gray-300 focus:ring-amber-400"
              />
              <span className="ml-3 text-amber-900 font-medium">{opt}</span>
            </label>
          ))}
        </div>
        {errors.propertyType && (
          <p className="text-red-600 text-sm mt-1">{errors.propertyType}</p>
        )}
      </div>

      {/* 2) Roof Directions */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-2">
          2) Wie ist Ihr Dach ausgerichtet? (Mehrfachauswahl möglich)
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {directionOptions.map((opt) => (
            <label
              key={opt}
              className="flex items-center p-3 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
            >
              <input
                type="checkbox"
                checked={state.directions.includes(opt)}
                onChange={() => toggleDirection(opt)}
                className="w-5 h-5 text-amber-600 border-gray-300 focus:ring-amber-400"
              />
              <span className="ml-3 text-amber-900 font-medium">{opt}</span>
            </label>
          ))}
        </div>
        {errors.directions && (
          <p className="text-red-600 text-sm mt-1">{errors.directions}</p>
        )}
      </div>

      {/* 3) Roof Age */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-2">
          3) Wie alt ist Ihr Dach?
        </p>
        <select
          value={state.roofAge}
          onChange={(e) =>
            setState((prev) => ({ ...prev, roofAge: e.target.value }))
          }
          className="mt-2 block w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-amber-400 focus:border-amber-500 bg-amber-50 text-amber-900 font-medium"
        >
          <option value="">-- wählen --</option>
          {roofAgeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.roofAge && (
          <p className="text-red-600 text-sm mt-1">{errors.roofAge}</p>
        )}
      </div>

      {/* 4) Electricity Consumption */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-2">
          4) Wie hoch ist Ihr Stromverbrauch pro Jahr?
        </p>
        <select
          value={state.consumption}
          onChange={(e) =>
            setState((prev) => ({ ...prev, consumption: e.target.value }))
          }
          className="mt-2 block w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-amber-400 focus:border-amber-500 bg-amber-50 text-amber-900 font-medium"
        >
          <option value="">-- wählen --</option>
          {consumptionOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.consumption && (
          <p className="text-red-600 text-sm mt-1">{errors.consumption}</p>
        )}
      </div>

      {/* 5) Additional Interest */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-2">
          5) Sind Sie auch an weiteren Energielösungen interessiert?
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {interestOptions.map((opt) => (
            <label
              key={opt}
              className="flex items-center p-3 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
            >
              <input
                type="radio"
                name="moreInterest"
                value={opt}
                checked={state.moreInterest === opt}
                onChange={() =>
                  setState((prev) => ({ ...prev, moreInterest: opt }))
                }
                className="w-5 h-5 text-amber-600 border-gray-300 focus:ring-amber-400"
              />
              <span className="ml-3 text-amber-900 font-medium">{opt}</span>
            </label>
          ))}
        </div>
        {errors.moreInterest && (
          <p className="text-red-600 text-sm mt-1">{errors.moreInterest}</p>
        )}
      </div>

      <hr className="my-6 border-amber-200" />

      {/* Optional Contact Info */}
      <div>
        <p className="text-md font-semibold text-amber-800 mb-3">
          Optional: Kontaktinformationen
        </p>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            value={state.name || ""}
            onChange={(e) =>
              setState((prev) => ({ ...prev, name: e.target.value }))
            }
            className="w-full px-4 py-3 border border-amber-200 rounded-lg bg-amber-50 focus:ring-amber-400 focus:border-amber-500 text-amber-900 font-medium"
          />
          <input
            type="email"
            placeholder="E-Mail"
            value={state.email || ""}
            onChange={(e) =>
              setState((prev) => ({ ...prev, email: e.target.value }))
            }
            className="w-full px-4 py-3 border border-amber-200 rounded-lg bg-amber-50 focus:ring-amber-400 focus:border-amber-500 text-amber-900 font-medium"
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email}</p>
          )}
          <input
            type="tel"
            placeholder="Telefon"
            value={state.phone || ""}
            onChange={(e) =>
              setState((prev) => ({ ...prev, phone: e.target.value }))
            }
            className="w-full px-4 py-3 border border-amber-200 rounded-lg bg-amber-50 focus:ring-amber-400 focus:border-amber-500 text-amber-900 font-medium"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-amber-500 cursor-pointer text-white font-bold py-3 rounded-xl hover:bg-amber-600 disabled:opacity-50 transition-colors"
      >
        {submitting ? "Senden..." : "Einschätzung anfordern"}
      </button>
    </form>
  );
};
