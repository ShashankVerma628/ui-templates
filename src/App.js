import "./index.css";
import BType1 from "./components/Banners/BType1";
import { useEffect, useState } from "react";
import fontStyles from "./styles/fonts.module.css";
import { loadFont } from "./hooks/loadFont";
import {
  applyTheme,
  themeBlue,
  themeGreen,
  themeOrange,
  themeOriginal,
  themePink,
  // themePurple,
} from "./utils/constants";
import RenderBannersList from "./components/Banners/RenderBannersList";

function App() {
  const [show, setShow] = useState(true);

  const [selectedFont, setSelectedFont] = useState("Roboto");

  useEffect(() => {
    loadFont(selectedFont); // load only when needed
  }, [selectedFont]);

  const closeBanner = () => {
    setShow(false);
  };

  // Pick a theme (from the ones we created: themeBlue, themeGreen, themePink, etc.)
  const selectedTheme = themeOrange;

  // Now pass themedBannerData to your Banner component

  const bannerData = {
    name: "testing",
    title: 'title',
    banner_type: "type_2",
    type: "banners",
    settings: {
      title: "Get 20% on All Women's Apparel! Hurry",
      title_align: "center",
      title_text_color: "#222", // Dark gray instead of pure black
      title_text_size: 28, // Bigger heading for impact
      sub_title: "LIMITED TIME OFFER",
      sub_title_align: "center",
      sub_title_text_color: "#666", // Softer gray
      sub_title_text_size: 16,
      left_container_settings: {
        left_container_padding_vertical: 40,
        left_container_padding_horizontal: 40,
        add_image_background: false,
        left_container_background_color: "#ddd",
        // bg_image_url: "https://picsum.photos/1100/1100", // if image is present
      },
      font_styles: "Roboto, sans-serif", // Font changes only in title
      show_desc: true,
      desc_settings: {
        desc_text: "Shop your favorites and enjoy an exclusive discount!",
        desc_align: "center",
        desc_text_color: "#444",
        desc_text_size: 14,
      },
      enable_timer: true,
      timer_settings: {
        timer_type: "type1",
        show_days: true,
        days_text: "Days",
        hours_text: "Hours",
        mins_text: "Mins",
        sec_text: "Secs",
        start_time: new Date().toISOString().slice(0, 19).replace("T", " "),
        end_time: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 19)
          .replace("T", " "),
        timezone: "",
        show_text_below_time: true,
        timer_align: "center",
        time_text_color: "#111",
        time_text_size: 16,
        below_text_color: "#555",
        below_text_size: 12,
        block_background_color: "#f8f9fa",
        block_size: 60,
        block_border_size: 1,
        block_border_color: "#ddd",
        show_expired_time_text: true,
        expired_time_text_color: "#c0392b",
        expired_time_text_size: 16,
        expired_time_text: "Sale has ended!",
      },
      show_coupon: true,
      coupon_settings: {
        coupon_type: "type1",
        coupon_code_text: "COUPONCODE",
        border_size: 1,
        border_color: "#000",
        border_type: "dashed", // dotted or solid or none
        padding_vertical: 10,
        padding_horizontal: 20,
        copied_text: "bruh!!!",
        copied_bg_color: "red",
        copied_text_color: "#fff",
        copied_border_type: "solid",
        copied_border_color: "red",
        copied_border_size: 1,
        coupon_code_bg_color: "transparent",
        coupon_code_text_color: "#000",
      },
      show_right_container: true,
      show_right_on_mobile: false,
      right_container_settings: {
        show_image: false,
        image_url:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%236a11cb;stop-opacity:1' /><stop offset='100%' style='stop-color:%232575fc;stop-opacity:1' /></linearGradient></defs><rect width='100%' height='100%' fill='url(%23grad)' /></svg>",
        image_fit: "cover",
        background_color:
          "linear-gradient(90deg, rgba(28, 26, 26, 1) 0%, rgba(240, 240, 240, 1) 100%)",
      },
      enable_banner_animation: true,
      banner_animation_settings: {
        animation_type: "fade",
        animation_duration: 1,
      },
      show_button: true,
      button_settings: {
        button_type: "primary",
        button_text: "Shop Now",
        button_text_color: "#fff",
        button_bg_color: "#000",
        button_border_size: 1,
        button_border_color: "#000",
        button_border_type: "solid",
      },
      show_close_icon: true,
      close_icon_settings: {
        color: "#fff",
        size: 30,
        left_color: "#000",
      },
    },
  };

  // Apply it
  const themedBannerData = applyTheme(bannerData, selectedTheme);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "gray",
      }}
    >
      {/* Try changing animationType to "fade", "fromLeft", "fromRight", "fromTop", "fromBottom", "none" */}
      <RenderBannersList
        show={show}
        bannerData={themedBannerData}
        handleClose={closeBanner}
      />
    </div>
  );
}

export default App;
