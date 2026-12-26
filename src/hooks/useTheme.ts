import {useContext} from "react";
import {AppStore} from "../context/AppStore";

export const useTheme = () => {
  const {theme, setTheme} = useContext(AppStore)!;
  return {theme, setTheme};
};
