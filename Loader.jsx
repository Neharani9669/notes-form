import React, { useEffect, useState } from 'react';

function Loader() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + '.' : ''));
    }, 500); // update dots every 0.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader">
      Loading your notes{dots}
    </div>
  );
}

export default Loader;
