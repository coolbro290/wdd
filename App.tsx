
import React, { useEffect, useState } from 'react';
import Envelope from './components/Envelope';
import { trackView } from './services/trackingService';

const App: React.FC = () => {
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    // Track the view once when the app loads. This could also be tied to the 
    // user's first interaction, like clicking the seal.
    if (!tracked) {
      trackView();
      setTracked(true);
    }
  }, [tracked]);

  return (
    <main 
      className="bg-cover bg-center min-h-screen w-full flex items-center justify-center p-4 overflow-hidden"
      style={{backgroundImage: 'url(https://i.postimg.cc/zGY4YPh4/backgroung.jpg)'}}
    >
      <Envelope />
    </main>
  );
};

// FIX: Add default export for the App component.
export default App;