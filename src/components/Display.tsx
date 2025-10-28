import * as React from "react";
import { useSettingsProvider } from "../providers/settings-provider.tsx";
import classes from "../styles/display.module.css";
import type { Position } from "../types.ts";

const Display = () => {
  const canvasRef = React.useRef<null | HTMLCanvasElement>(null);
  const canvasWidthRef = React.useRef(0);
  const canvasHeightRef = React.useRef(0);

  const settingsProvider = useSettingsProvider();

  // Canvas initialization
  React.useEffect(() => {
    const { current: canvas } = canvasRef;

    if (!canvas) return;

    const canvasParentElement = canvas.parentElement!;

    const { width: parentWidth, height: parentHeight } =
      canvasParentElement.getBoundingClientRect();

    canvasWidthRef.current = parentWidth;
    canvasHeightRef.current = parentHeight;

    canvas.width = parentWidth;
    canvas.height = parentHeight;
  }, []);

  React.useEffect(() => {
    if (!settingsProvider) return;

    const { current: canvas } = canvasRef;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.reset();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "black";
    ctx.fillStyle = "black";

    const { current: canvasHeight } = canvasHeightRef;
    const { current: canvasWidth } = canvasWidthRef;

    const {
      settings: {
        circleColor,
        circleRadius,
        dotColor,
        dotCount,
        dotSize,
        edgeColor,
        jumpDistance,
      },
    } = settingsProvider;

    const theta = (2 * Math.PI) / dotCount;
    const dots: Position[] = [];

    const renderCircle = () => {
      ctx.beginPath();
      ctx.strokeStyle = circleColor;
      ctx.arc(canvasWidth / 2, canvasHeight / 2, circleRadius, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.closePath();
    };

    const calcDots = () => {
      for (let i = 0; i < dotCount; i++) {
        const x = circleRadius * Math.cos(theta * i) + canvasWidth / 2;

        const y = circleRadius * Math.sin(theta * i) + canvasHeight / 2;

        const dotPosition: Position = [x, y];

        dots.push(dotPosition);
      }
    };

    const renderDots = () => {
      if (dotSize <= 0) return;

      for (const [x, y] of dots) {
        ctx.beginPath();
        ctx.fillStyle = dotColor;
        ctx.arc(x, y, dotSize, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
      }
    };

    const renderEdges = () => {
      for (let i = 0; i < dots.length; i++) {
        const [x1, y1] = dots[i]!;
        const [x2, y2] = dots[(i + jumpDistance) % dots.length]!;

        ctx.beginPath();
        ctx.strokeStyle = edgeColor;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.closePath();
      }
    };

    renderCircle();
    calcDots();
    renderDots();
    renderEdges();
  }, [settingsProvider]);

  return (
    <section className={classes["root"]}>
      <canvas ref={canvasRef}></canvas>
    </section>
  );
};

export default Display;
