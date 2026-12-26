import {createContext} from "react";
import type {themeTypes} from "../types";

export interface AppContextType {
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  theme: themeTypes;
  setTheme: React.Dispatch<React.SetStateAction<themeTypes>>;
}

export const AppStore = createContext<AppContextType | undefined>(undefined);
