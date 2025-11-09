import ThailandFlag from '../assets/flag/thailand.png';
import AmericaFlag from '../assets/flag/america.png';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Language = () => {
  const { i18n } = useTranslation();
  const [checked, setChecked] = useState(i18n.language === 'th');

  const handleToggle = () => {
    const newChecked = !checked;
    setChecked(newChecked);
    i18n.changeLanguage(newChecked ? 'th' : 'en'); 
  };

  useEffect(() => {
    setChecked(i18n.language === 'th');
  }, [i18n.language]);

  return (
    <button
      onClick={handleToggle}
      className="w-10 h-10 rounded-full shadow-lg flex items-center justify-center bg-cyan-600 hover:scale-105 transition-transform duration-200"
    >
      <img
        src={checked ? ThailandFlag : AmericaFlag}
        alt="flag"
        className="w-8 h-8 object-contain"
      />
    </button>
  );
};

export default Language;
