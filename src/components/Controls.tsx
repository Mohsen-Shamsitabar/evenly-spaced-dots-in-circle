import { useSettingsProvider } from "../providers/settings-provider.tsx";
import classes from "../styles/controls.module.css";
import type { SettingName } from "../types.ts";
import SettingListItem from "./SettingListItem.tsx";

const Controls = () => {
  const settingsProvider = useSettingsProvider();

  if (!settingsProvider) return null;

  const { settings } = settingsProvider;

  const renderSettings = () => {
    return Object.keys(settings).map(setting => (
      <SettingListItem
        key={setting}
        settingName={setting as SettingName}
      />
    ));
  };

  return (
    <section className={classes["root"]}>
      <p className={classes["description-text"]}>
        Write "transparent" in color fields to make the property hidden
      </p>

      <ul className={classes["settings-list"]}>{renderSettings()}</ul>
    </section>
  );
};

export default Controls;
