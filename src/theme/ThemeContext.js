import { createContext, useContext } from 'react';

export const ThemeContext = createContext({ palette: {} });

export const useTheme = () => useContext(ThemeContext);
