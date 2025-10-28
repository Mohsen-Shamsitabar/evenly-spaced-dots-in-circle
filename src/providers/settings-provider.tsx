import * as React from "react";
import type { SETTING_NAMES } from "../constants.ts";

export type Settings = {
  [SETTING_NAMES.CIRCLE_RADIUS]: number;
  [SETTING_NAMES.CIRCLE_COLOR]: string;
  [SETTING_NAMES.JUMP_DISTANCE]: number;
  [SETTING_NAMES.DOT_COLOR]: string;
  [SETTING_NAMES.DOT_SIZE]: number;
  [SETTING_NAMES.DOT_COUNT]: number;
  [SETTING_NAMES.EDGE_COLOR]: string;
};

type SettingsContextValue = {
  settings: Settings;
};

const SettingsContext = React.createContext<SettingsContextValue | null>(null);

type ProviderProps = {
  children: React.ReactNode;
  context: SettingsContextValue;
};

export const SettingsProvider = (props: ProviderProps) => {
  const { children, context } = props;

  return (
    <SettingsContext.Provider value={context}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsProvider = () => React.useContext(SettingsContext);
