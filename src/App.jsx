// src/App.jsx
import React from 'react';
import BrowserWindow from './components/BrowserWindow';

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen w-screen flex items-center justify-center">
      <BrowserWindow />
    </div>
  );
};

export default App;