import type { SETTING_NAMES, SETTING_SETTER_NAMES } from "./constants.ts";

export type Position = [number, number];

export type SettingName = (typeof SETTING_NAMES)[keyof typeof SETTING_NAMES];

export type SetterName =
  (typeof SETTING_SETTER_NAMES)[keyof typeof SETTING_SETTER_NAMES];
