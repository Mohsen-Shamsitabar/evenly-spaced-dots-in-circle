import { settingToSetterMap } from "../constants.ts";
import { useSettersProvider } from "../providers/setters-provider.tsx";
import { useSettingsProvider } from "../providers/settings-provider.tsx";
import classes from "../styles/setting-list-item.module.css";
import type { SettingName } from "../types.ts";

type Props = {
  settingName: SettingName;
};

const SettingListItem = (props: Props) => {
  const { settingName } = props;

  const settingsProvider = useSettingsProvider();
  const settersProvider = useSettersProvider();

  if (!settingsProvider || !settersProvider) return null;

  const { settings } = settingsProvider;
  const { setters } = settersProvider;

  const setterName = settingToSetterMap[settingName];

  const inputType = settingName.includes("Color") ? "text" : "number";

  return (
    <li
      className={classes["root"]}
      id={`${settingName}-form`}
      key={`${settingName}-form`}
    >
      <label
        id={`${settingName}-label`}
        htmlFor={`${settingName}-field`}
      >
        {settingName}
      </label>

      <input
        type={inputType}
        id={`${settingName}-field`}
        name={`${settingName}-field`}
        aria-labelledby={`${settingName}-label`}
        value={settings[settingName]}
        onChange={e => {
          const value = e.target.value;

          if (inputType === "number") {
            (setters[setterName] as (_: number) => void)(Number(value));
            return;
          }

          (setters[setterName] as (_: string) => void)(value);
        }}
      />
    </li>
  );
};

export default SettingListItem;
