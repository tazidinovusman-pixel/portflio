import React, { useState, useEffect } from 'react';
import BentoPortfolio from './BentoPortfolio';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BentoPortfolio darkMode={darkMode} setDarkMode={setDarkMode} />
  );
}

export default App;