// ButtonTheme.tsx
import { useEffect } from 'react';
import { HiSun } from "react-icons/hi";
import { BsFillMoonFill } from "react-icons/bs";

interface ThemeProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

const Theme = ({ darkMode, setDarkMode }: ThemeProps) => {
  useEffect(() => {
    // ✅ โหลดค่าจาก localStorage ตอนเริ่มต้น
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }, [setDarkMode]);
  useEffect(() => {
    // ✅ โหลดค่าจาก localStorage ตอนเริ่มต้น
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      localStorage.setItem("theme", "dark");

    } else {
      html.classList.remove('dark');
      localStorage.setItem("theme", "light");

    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(prev => !prev)}
      className="w-10 h-10 text-yellow-500 flex items-center justify-center rounded-full bg-cyan-600 shadow-lg hover:scale-105 transition-transform duration-200 text-3xl"
    >
      {darkMode ? <HiSun size={40} /> : <BsFillMoonFill />}
    </button>
  )
}

export default Theme;
