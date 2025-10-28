import * as React from "react";
import type { SETTING_SETTER_NAMES } from "../constants.ts";
import type { Settings } from "./settings-provider.tsx";

type Setters = {
  [SETTING_SETTER_NAMES.CIRCLE_RADIUS]: React.Dispatch<
    React.SetStateAction<Settings["circleRadius"]>
  >;
  [SETTING_SETTER_NAMES.CIRCLE_COLOR]: React.Dispatch<
    React.SetStateAction<Settings["circleColor"]>
  >;
  [SETTING_SETTER_NAMES.JUMP_DISTANCE]: React.Dispatch<
    React.SetStateAction<Settings["jumpDistance"]>
  >;
  [SETTING_SETTER_NAMES.DOT_COLOR]: React.Dispatch<
    React.SetStateAction<Settings["dotColor"]>
  >;
  [SETTING_SETTER_NAMES.DOT_SIZE]: React.Dispatch<
    React.SetStateAction<Settings["dotSize"]>
  >;
  [SETTING_SETTER_NAMES.DOT_COUNT]: React.Dispatch<
    React.SetStateAction<Settings["dotCount"]>
  >;
  [SETTING_SETTER_NAMES.EDGE_COLOR]: React.Dispatch<
    React.SetStateAction<Settings["edgeColor"]>
  >;
};

type SettersContextValue = { setters: Setters };

const SettersContext = React.createContext<SettersContextValue | null>(null);

type ProviderProps = {
  children: React.ReactNode;
  context: SettersContextValue;
};

export const SettersProvider = (props: ProviderProps) => {
  const { children, context } = props;

  return (
    <SettersContext.Provider value={context}>
      {children}
    </SettersContext.Provider>
  );
};

export const useSettersProvider = () => React.useContext(SettersContext);
