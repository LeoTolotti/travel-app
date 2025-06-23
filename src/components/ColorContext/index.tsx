import React, { createContext, useContext, useState } from 'react';

const ColorContext = createContext({
  bgColor: '#4f3434',
  setBgColor: (color: string) => {},
});

export function ColorProvider({ children }: { children: React.ReactNode }) {
  const [bgColor, setBgColor] = useState('#868686');
  return (
    <ColorContext.Provider value={{ bgColor, setBgColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export function useColor() {
  return useContext(ColorContext);
}
