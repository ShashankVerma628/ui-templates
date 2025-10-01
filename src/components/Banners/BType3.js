import styles from "../../styles/Banners/btype3.module.css";
import RenderButton from "../Buttons/RenderButton";
import RenderCoupon from "../Coupons/RenderCoupon";
import RenderTimer from "../Timer/RenderTimer";
import RenderIcon from "../Icons/RenderIcon";
import { getTemplateSettings } from "../../utils/constants";

// BType3: Bold announcement banner with centered content
// Purpose: Flash sales, urgent announcements, limited-time offers
const BType3 = ({
  bannerData,
  settings,
  isActive,
  animationType,
  animationDurationCss,
  handleClose,
}) => {
  const animationClass = styles[animationType] || "";

  return (
    <div
      className={`${styles.banner_wrapper} ${animationClass} ${
        isActive ? styles.show : ""
      }`}
      style={{
        fontFamily: getTemplateSettings(settings, "font_styles", "Roboto"),
        transitionDuration:
          animationType === "none" ? "0s" : animationDurationCss,
      }}
    >
      <div
        className={styles.banner_container}
        style={{
          background: getTemplateSettings(
            settings.left_container_settings,
            "left_container_background_color",
            "#fff"
          ),
          padding: `${getTemplateSettings(
            settings.left_container_settings,
            "left_container_padding_vertical",
            50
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
              )}) no-repeat center/cover`
            : getTemplateSettings(
                settings.left_container_settings,
                "left_container_background_color",
                "#fff"
              ),
        }}
      >
        {getTemplateSettings(settings, "show_close_icon", true) && (
          <button onClick={handleClose} className={styles.close_icon_btn}>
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
                24
              )}
            />
          </button>
        )}

        <div className={styles.content_wrapper}>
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
                14
              ),
              textAlign: getTemplateSettings(
                settings,
                "sub_title_align",
                "center"
              ),
            }}
          >
            {getTemplateSettings(settings, "sub_title", "FLASH SALE")}
          </p>

          <h2
            style={{
              color: getTemplateSettings(settings, "title_text_color", "#222"),
              fontSize: getTemplateSettings(settings, "title_text_size", 42),
              textAlign: getTemplateSettings(settings, "title_align", "center"),
            }}
            className={styles.main_heading}
          >
            {getTemplateSettings(settings, "title", "Limited Time Offer")}
          </h2>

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
                  16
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
                "Act fast before this deal expires"
              )}
            </p>
          )}

          {getTemplateSettings(settings, "enable_timer", false) && (
            <div
              className={styles.timer_wrapper}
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

          <div className={styles.buttons}>
            {getTemplateSettings(settings, "show_coupon", false) && (
              <div className={styles.coupon_wrapper}>
                <RenderCoupon
                  data={getTemplateSettings(settings, "coupon_settings", {})}
                />
              </div>
            )}

            {getTemplateSettings(settings, "show_button", true) && (
              <div className={styles.button_wrapper}>
                <RenderButton
                  type={getTemplateSettings(
                    settings.button_settings,
                    "button_type",
                    "primary"
                  )}
                  text={getTemplateSettings(
                    settings.button_settings,
                    "button_text",
                    "Claim Offer"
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
                      "#000"
                    ),
                    border: `${getTemplateSettings(
                      settings.button_settings,
                      "button_border_size",
                      0
                    )}px ${getTemplateSettings(
                      settings.button_settings,
                      "button_border_type",
                      "solid"
                    )} ${getTemplateSettings(
                      settings.button_settings,
                      "button_border_color",
                      "#000"
                    )}`,
                    padding: "16px 48px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BType3;
