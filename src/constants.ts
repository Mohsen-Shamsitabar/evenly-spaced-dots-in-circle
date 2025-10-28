export const SETTING_NAMES = {
  CIRCLE_RADIUS: "circleRadius",
  CIRCLE_COLOR: "circleColor",
  JUMP_DISTANCE: "jumpDistance",
  DOT_COLOR: "dotColor",
  DOT_SIZE: "dotSize",
  DOT_COUNT: "dotCount",
  EDGE_COLOR: "edgeColor",
} as const;

export const SETTING_SETTER_NAMES = {
  CIRCLE_RADIUS: "setCircleRadius",
  CIRCLE_COLOR: "setCircleColor",
  JUMP_DISTANCE: "setJumpDistance",
  DOT_COLOR: "setDotColor",
  DOT_SIZE: "setDotSize",
  DOT_COUNT: "setDotCount",
  EDGE_COLOR: "setEdgeColor",
} as const;

export const settingToSetterMap = {
  circleColor: "setCircleColor",
  circleRadius: "setCircleRadius",
  dotColor: "setDotColor",
  dotCount: "setDotCount",
  dotSize: "setDotSize",
  edgeColor: "setEdgeColor",
  jumpDistance: "setJumpDistance",
} as const;

export const SETTING_INIT_VAL = {
  circleColor: 150,
  circleRadius: "black",
  jumpDistance: 1,
  dotColor: "red",
  dotSize: 4,
  dotCount: 4,
  edgeColor: "green",
} as const;
