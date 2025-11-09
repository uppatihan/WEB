import { useState } from "react";
import Theme from "./ButtonTheme";
import Language from "./ButtonLanguage";
import { FaArrowAltCircleDown } from "react-icons/fa";

const ButtonDropdownForSign = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const dropdownItems = [
    { label: <Theme darkMode={darkMode} setDarkMode={setDarkMode} />, angle: 150 },
    { label: <Language key="language" />, angle: 105 },
  ];

  const radius = 65;

  return (
    <div className="relative flex justify-end items-center p-5">
      {/* ปุ่มหลัก */}
      <button
        onClick={() => setOpenDropdown((prev) => !prev)}
        className="bg-white dark:bg-gray-800 rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-200 z-50"
      >
        <FaArrowAltCircleDown
          size={45}
          className={`text-cyan-600 transform transition-transform duration-500 ${
            openDropdown ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* ปุ่มย่อย */}
      {dropdownItems.map((item, index) => {
        const angleRad = (item.angle * Math.PI) / 180;
        const x = radius * Math.cos(angleRad);
        const y = radius * Math.sin(angleRad);

        return (
          <div
            key={index}
            className={`rounded-full shadow flex items-center justify-center 
              bg-white dark:bg-gray-800 absolute transition-all duration-700 ease-out
              ${openDropdown ? "opacity-100" : "opacity-0"} 
            `}
            style={{
              transform: openDropdown
                ? `translate(${x}px, ${y}px)`
                : "translate(0px, 0px)",
              pointerEvents: openDropdown ? "auto" : "none",
            }}
          >
            {item.label}
          </div>
        );
      })}
    </div>
  );
};

export default ButtonDropdownForSign;
