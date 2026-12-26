import {useEffect, useState} from "react";
import type {JSX, ReactNode} from "react";
import type {themeTypes} from "../types";
import {AppStore} from "./AppStore";

const AppContext = ({children}: {children: ReactNode}): JSX.Element => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [theme, setTheme] = useState<themeTypes>("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const value = {
    isLoading,
    setIsLoading,
    theme,
    setTheme,
  };
  return <AppStore.Provider value={value}>{children}</AppStore.Provider>;
};

export default AppContext;
