import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <header className="bg-amber-400 pb-10">
      <div className="flex flex-col max-w-[90%] mx-auto">
        <div className="flex bg-white w-full p-5 rounded-b-xl mb-5">
          <Image
            alt="logo"
            src="https://schoenergie.de/wp-content/uploads/2022/01/logo-schoenergie.svg"
            width={200}
            height={150}
          />
        </div>
        <div className="flex flex-col gap-2 px-10  mb-10">
          <h1 className="text-gray-800 font-bold text-4xl leading-12 italic">
            Solar-Survey Ersteinschätzung für Ihre Dachanlage
          </h1>
          <p className="text-gray-600 text-2xl italic">
            5 Fragen, 2 Minuten. Optional: Kontakt für individuelle Berechnung.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
