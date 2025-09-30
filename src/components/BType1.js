import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/Banners/btype1.module.css";
import RenderButton from "./Buttons/RenderButton";
import RenderCoupon from "./Coupons/RenderCoupon";
import RenderTimer from "./Timer/RenderTimer";
import RenderIcon from "./Icons/RenderIcon";
import { getTemplateSettings } from "../utils/constants";

const parseToMs = (val) => {
  // Accept: number (seconds), "0.5s", "500ms", "0.5"
  if (typeof val === "number") return val * 1000;
  if (typeof val !== "string") return 500;
  if (val.endsWith("ms")) return parseFloat(val);
  if (val.endsWith("s")) return parseFloat(val) * 1000;
  // fallback: treat as seconds (e.g. "0.5")
  return parseFloat(val) * 1000;
};

const toCssDuration = (val) => {
  if (typeof val === "number") return `${val}s`; // e.g. 0.5 -> "0.5s"
  if (typeof val === "string") {
    if (val.endsWith("ms") || val.endsWith("s")) return val;
    // if just "0.5" assume seconds
    return `${val}s`;
  }
  return "0.5s";
};

const BType1 = ({ bannerData, show, handleClose }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const timers = useRef([]);

  const settings = bannerData?.settings || {};

  // derive animation values (so we can depend on them)
  const animationType = getTemplateSettings(
    settings.banner_animation_settings,
    "animation_type",
    "none"
  );
  const rawAnimationDuration = getTemplateSettings(
    settings.banner_animation_settings,
    "animation_duration",
    "0.5s"
  );

  const animationDurationMs = parseToMs(rawAnimationDuration);
  const animationDurationCss = toCssDuration(rawAnimationDuration);

  // map the animationType to module class (directly use styles[animationType])
  const animationClass = styles[animationType] || "";

  // cleanup helper
  const clearAllTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => {
    clearAllTimers();

    const isNone = animationType === "none";

    if (show) {
      // mount immediately
      setIsMounted(true);

      if (isNone) {
        // no animation — show instantly
        // ensure paint (small delay) then set active so CSS is consistent
        const t = setTimeout(() => setIsActive(true), 0);
        timers.current.push(t);
      } else {
        // start hidden, flip active next tick to trigger entry animation
        setIsActive(false);
        const t = setTimeout(() => setIsActive(true), 20); // small tick
        timers.current.push(t);
      }
    } else {
      // trigger exit by removing active
      if (isNone) {
        setIsActive(false);
        setIsMounted(false);
      } else {
        setIsActive(false);
        // wait for animation to finish before unmount
        const t = setTimeout(() => setIsMounted(false), animationDurationMs);
        timers.current.push(t);
      }
    }

    return () => clearAllTimers();
    // depend on derived values rather than the entire settings object
  }, [show, animationType, animationDurationMs]);

  if (!isMounted) return null;

  return (
    <div
      className={`${styles.banner_wrapper} ${animationClass} ${
        isActive ? styles.show : ""
      }`}
      style={{
        fontFamily: getTemplateSettings(settings, "font_styles", "Roboto"),
        transitionDuration:
          animationType === "none" ? "0s" : animationDurationCss,
        transitionProperty: "transform, opacity",
        transitionTimingFunction: "ease-in-out",
      }}
    >
      <div className={styles.banner_container}>
        <div className={styles.left_wrapper}>
          <div
            className={styles.left_wrapper_container}
            style={{
              padding: `${getTemplateSettings(
                settings.left_container_settings,
                "left_container_padding_vertical",
                40
              )}px ${getTemplateSettings(
                settings.left_container_settings,
                "left_container_padding_horizontal",
                40
              )}px`,
              background: getTemplateSettings(
                settings.left_container_settings,
                "add_image_background",
                false
              )
                ? `url(${getTemplateSettings(
                    settings.left_container_settings,
                    "bg_image_url",
                    "skdfjklsfdl"
                  )})`
                : getTemplateSettings(
                    settings.left_container_settings,
                    "left_container_background_color",
                    "#fff"
                  ),
            }}
          >
            <h2
              style={{
                color: getTemplateSettings(
                  settings,
                  "title_text_color",
                  "#222"
                ),
                fontSize: getTemplateSettings(settings, "title_text_size", 28),
                textAlign: getTemplateSettings(
                  settings,
                  "title_align",
                  "center"
                ),
              }}
              className={styles.main_heading}
            >
              {getTemplateSettings(settings, "title", "Banner Title")}
            </h2>
            <p
              className={styles.sub_text}
              style={{
                color: getTemplateSettings(
                  settings,
                  "sub_title_text_color",
                  "#666"
                ),
                fontSize: getTemplateSettings(
                  settings,
                  "sub_title_text_size",
                  16
                ),
                textAlign: getTemplateSettings(
                  settings,
                  "sub_title_align",
                  "center"
                ),
              }}
            >
              {getTemplateSettings(settings, "sub_title", "Sub Title")}
            </p>

            {getTemplateSettings(settings, "show_desc", false) && (
              <p
                className={styles.desc}
                style={{
                  color: getTemplateSettings(
                    settings.desc_settings,
                    "desc_text_color",
                    "#444"
                  ),
                  fontSize: getTemplateSettings(
                    settings.desc_settings,
                    "desc_text_size",
                    14
                  ),
                  textAlign: getTemplateSettings(
                    settings.desc_settings,
                    "desc_align",
                    "center"
                  ),
                }}
              >
                {getTemplateSettings(
                  settings.desc_settings,
                  "desc_text",
                  "Random description"
                )}
              </p>
            )}

            {getTemplateSettings(settings, "enable_timer", false) && (
              <div
                style={{
                  display: "flex",
                  justifyContent: getTemplateSettings(
                    settings.timer_settings,
                    "timer_align",
                    "center"
                  ),
                  alignItems: getTemplateSettings(
                    settings.timer_settings,
                    "timer_align",
                    "center"
                  ),
                }}
              >
                <RenderTimer
                  type="type_1"
                  data={getTemplateSettings(settings, "timer_settings", {})}
                />
              </div>
            )}

            {getTemplateSettings(settings, "show_coupon", false) && (
              <RenderCoupon
                data={getTemplateSettings(settings, "coupon_settings", {})}
              />
            )}

            {getTemplateSettings(settings, "show_button", true) && (
              <RenderButton
                type={getTemplateSettings(
                  settings.button_settings,
                  "button_type",
                  "primary"
                )}
                text={getTemplateSettings(
                  settings.button_settings,
                  "button_text",
                  "Click Me"
                )}
                customStyles={{
                  color: getTemplateSettings(
                    settings.button_settings,
                    "button_text_color",
                    "#fff"
                  ),
                  background: getTemplateSettings(
                    settings.button_settings,
                    "button_bg_color",
                    "#007bff"
                  ),
                  border: `${getTemplateSettings(
                    settings.button_settings,
                    "button_border_size"
                  )}px ${getTemplateSettings(
                    settings.button_settings,
                    "button_border_type",
                    "solid"
                  )} ${getTemplateSettings(
                    settings.button_settings,
                    "button_border_color",
                    "#007bff"
                  )}`,
                }}
              />
            )}
          </div>
          {getTemplateSettings(settings, "show_close_icon", true) && (
            <button
              onClick={handleClose}
              className={styles.left_close_icon_btn}
            >
              <RenderIcon
                type="close_icon"
                color={getTemplateSettings(
                  settings.close_icon_settings,
                  "left_color",
                  "#000"
                )}
                size={getTemplateSettings(
                  settings.close_icon_settings,
                  "size",
                  20
                )}
              />
            </button>
          )}
        </div>

        {getTemplateSettings(settings, "show_right_container", true) && (
          <div
            className={styles.right_wrapper}
            style={{
              background: getTemplateSettings(
                settings.right_container_settings,
                "show_image",
                false
              )
                ? getTemplateSettings(
                    settings.right_container_settings,
                    "image_url",
                    "https://picsum.photos/200/300"
                  )
                : getTemplateSettings(
                    settings.right_container_settings,
                    "background_color",
                    "linear-gradient(135deg, #6a11cb, #2575fc)"
                  ),
            }}
          >
            {getTemplateSettings(settings, "show_close_icon", true) && (
              <button
                onClick={handleClose}
                className={styles.close_icon_btn}
                style={{
                  color: getTemplateSettings(
                    settings.close_icon_settings,
                    "color",
                    "#000"
                  ),
                }}
              >
                <RenderIcon
                  type="close_icon"
                  color={getTemplateSettings(
                    settings.close_icon_settings,
                    "color",
                    "#000"
                  )}
                  size={getTemplateSettings(
                    settings.close_icon_settings,
                    "size",
                    20
                  )}
                />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BType1;
