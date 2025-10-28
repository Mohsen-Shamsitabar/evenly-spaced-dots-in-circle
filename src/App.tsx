import * as React from "react";
import Controls from "./components/Controls.tsx";
import Display from "./components/Display.tsx";
import { SETTING_INIT_VAL } from "./constants.ts";
import { SettersProvider } from "./providers/setters-provider.tsx";
import {
  SettingsProvider,
  type Settings,
} from "./providers/settings-provider.tsx";
import classes from "./styles/app.module.css";

const App = () => {
  const [circleRadius, setCircleRadius] = React.useState<
    Settings["circleRadius"]
  >(SETTING_INIT_VAL.circleColor);

  const [circleColor, setCircleColor] = React.useState<Settings["circleColor"]>(
    SETTING_INIT_VAL.circleRadius,
  );

  const [jumpDistance, setJumpDistance] = React.useState<
    Settings["jumpDistance"]
  >(SETTING_INIT_VAL.jumpDistance);

  const [dotColor, setDotColor] = React.useState<Settings["dotColor"]>(
    SETTING_INIT_VAL.dotColor,
  );

  const [dotSize, setDotSize] = React.useState<Settings["dotSize"]>(
    SETTING_INIT_VAL.dotSize,
  );

  const [dotCount, setDotCount] = React.useState<Settings["dotCount"]>(
    SETTING_INIT_VAL.dotCount,
  );

  const [edgeColor, setEdgeColor] = React.useState<Settings["edgeColor"]>(
    SETTING_INIT_VAL.edgeColor,
  );

  const setters = {
    setCircleColor,
    setCircleRadius,
    setDotColor,
    setDotCount,
    setDotSize,
    setEdgeColor,
    setJumpDistance,
  };

  const settings = {
    circleColor,
    circleRadius,
    dotColor,
    dotCount,
    dotSize,
    edgeColor,
    jumpDistance,
  };

  return (
    <SettingsProvider context={{ settings }}>
      <SettersProvider context={{ setters }}>
        <main className={classes["main-container"]}>
          <Display />

          <Controls />
        </main>
      </SettersProvider>
    </SettingsProvider>
  );
};

export default App;
