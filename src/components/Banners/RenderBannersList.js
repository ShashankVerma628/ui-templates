"use client";

import { useEffect, useRef, useState } from "react";
import BType1 from "./BType1";
import BType2 from "./BType2";
import BType3 from "./BType3";
import BType4 from "./BType4";

const parseToMs = (val) => {
  if (typeof val === "number") return val * 1000;
  if (typeof val !== "string") return 500;
  if (val.endsWith("ms")) return Number.parseFloat(val);
  if (val.endsWith("s")) return Number.parseFloat(val) * 1000;
  return Number.parseFloat(val) * 1000;
};

const toCssDuration = (val) => {
  if (typeof val === "number") return `${val}s`;
  if (typeof val === "string") {
    if (val.endsWith("ms") || val.endsWith("s")) return val;
    return `${val}s`;
  }
  return "0.5s";
};

const RenderBannersList = ({ bannerData, show, handleClose }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const timers = useRef([]);

  const settings = bannerData?.settings || {};
  const bannerType = bannerData?.banner_type || "type_1";

  // Derive animation values
  const animationType =
    settings.banner_animation_settings?.animation_type || "none";
  const rawAnimationDuration =
    settings.banner_animation_settings?.animation_duration || "0.5s";

  const animationDurationMs = parseToMs(rawAnimationDuration);
  const animationDurationCss = toCssDuration(rawAnimationDuration);

  // Cleanup helper
  const clearAllTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => {
    clearAllTimers();

    const isNone = animationType === "none";

    if (show) {
      // Mount immediately
      setIsMounted(true);

      if (isNone) {
        // No animation — show instantly
        const t = setTimeout(() => setIsActive(true), 0);
        timers.current.push(t);
      } else {
        // Start hidden, flip active next tick to trigger entry animation
        setIsActive(false);
        const t = setTimeout(() => setIsActive(true), 20);
        timers.current.push(t);
      }
    } else {
      // Trigger exit by removing active
      if (isNone) {
        setIsActive(false);
        setIsMounted(false);
      } else {
        setIsActive(false);
        // Wait for animation to finish before unmount
        const t = setTimeout(() => setIsMounted(false), animationDurationMs);
        timers.current.push(t);
      }
    }

    return () => clearAllTimers();
  }, [show, animationType, animationDurationMs]);

  if (!isMounted) return null;

  const bannerProps = {
    bannerData,
    settings,
    isActive,
    animationType,
    animationDurationCss,
    handleClose,
  };

  switch (bannerType) {
    case "type_1":
      return <BType1 {...bannerProps} />;
    case "type_2":
      return <BType2 {...bannerProps} />;
    case "type_3":
      return <BType3 {...bannerProps} />;
    case "type_4":
      return <BType4 {...bannerProps} />;
    default:
      return <BType1 {...bannerProps} />;
  }
};

export default RenderBannersList;
