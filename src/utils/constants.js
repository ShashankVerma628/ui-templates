export function getTemplateSettings(obj, key, defaultValue) {
  if (!obj || typeof obj !== "object") return defaultValue;
  // if key exists (even if null or undefined) return its value
  if (Object.prototype.hasOwnProperty.call(obj, key)) {
    return obj[key] ?? defaultValue; // nullish coalescing for undefined/null
  }
  return defaultValue;
}

export const templates = [
  {
    name: "testing",
    title: "testing title",
    settings: {
      title: "Get 15% Off Today",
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
        add_image_background: true,
        left_container_background_color: "#fff",
        // bg_image_url: "" // if image is present
      },
      font_styles: "Roboto, sans-serif",
      show_desc: true,
      desc_settings: {
        desc_text: "Shop your favorites and enjoy an exclusive discount!",
        desc_align: "left",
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
        time_text_color: "#111",
        time_text_size: 16,
        below_text_color: "#555",
        below_text_size: 12,
        block_background_color: "#f8f9fa",
        block_size: 50, // minimum -> 50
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
        button_border_size: 0,
        button_border_color: "#000",
        button_border_size: 1,
        button_border_type: "solid",
      },
      show_close_icon: true,
      close_icon_settings: {
        color: "#fff",
        size: 20,
      },
    },
  },
  // Type 1
  {
    name: "testing",
    title: "testing title",
    banner_type: "type_1",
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
        left_container_background_color: "#fff",
        // bg_image_url: "https://picsum.photos/100/100", // if image is present
      },
      font_styles: "Roboto, sans-serif", // Font changes only in title
      show_desc: true,
      desc_settings: {
        desc_text: "Shop your favorites and enjoy an exclusive discount!",
        desc_align: "left",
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
        block_size: 50, // minimum -> 50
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
        show_image: false, // true doesn't work''''''''''''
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
        button_border_size: 0,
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
  },
  // Type 2
  {
    name: "testing",
    banner_type: "type_2",
    type: "banners",
    settings: {
      title: "Get 20% on All Women's Apparel! Hurry",
      title_align: "left",
      title_text_color: "#222", // Dark gray instead of pure black
      title_text_size: 28, // Bigger heading for impact
      sub_title: "LIMITED TIME OFFER",
      sub_title_align: "left",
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
        desc_align: "left",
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
        block_size: 50, // minimum -> 50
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
        button_border_size: 0,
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
  },
  // Type 3
  {
    name: "testing",
    banner_type: "type_3",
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
        left_container_padding_horizontal: 40, // doesn't work********
        add_image_background: false,
        left_container_background_color: "#ddd",
        // bg_image_url: "https://picsum.photos/1100/1100", // if image is present
      },
      font_styles: "Relaway, sans-serif", // Font changes only in title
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
        time_text_size: 26,
        below_text_color: "#555",
        below_text_size: 12,
        block_background_color: "#f8f9fa",
        block_size: 70,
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
  },
  //Type 4
  {
    name: "testing",
    title: 'title',
    banner_type: "type_4",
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
  },
];

/**
 * Deep merge helper for nested objects (does not overwrite whole sub-objects, only keys inside them)
 */
export function deepMerge(target, source) {
  for (const key in source) {
    if (
      source[key] &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key])
    ) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

/**
 * Apply theme to bannerData
 * @param {Object} bannerData - The full bannerData object
 * @param {Object} theme - Theme object with style overrides
 * @returns {Object} - New bannerData with merged theme
 */
export function applyTheme(bannerData, theme) {
  // clone to avoid mutating original
  const newData = JSON.parse(JSON.stringify(bannerData));
  newData.settings = deepMerge(newData.settings, theme);
  return newData;
}

export const themeBlue = {
  title_text_color: "#0d1b2a",
  sub_title_text_color: "#1b263b",
  left_container_settings: {
    left_container_background_color: "#ffffff",
  },
  desc_settings: {
    desc_text_color: "#415a77",
  },
  timer_settings: {
    time_text_color: "#1b263b",
    below_text_color: "#415a77",
    block_background_color: "#e9f2ff",
    block_border_color: "#007bff",
    expired_time_text_color: "#c0392b",
  },
  coupon_settings: {
    border_color: "#007bff",
    coupon_code_text_color: "#0d1b2a",
    coupon_code_bg_color: "#e9f2ff",
    copied_bg_color: "#007bff",
    copied_text_color: "#fff",
    copied_border_color: "#007bff",
  },
  right_container_settings: {
    background_color: "linear-gradient(135deg, #007bff 0%, #00c6ff 100%)",
  },
  button_settings: {
    button_text_color: "#fff",
    button_bg_color: "#007bff",
    button_border_color: "#007bff",
  },
  close_icon_settings: {
    color: "#fff",
  },
};

export const themeGreen = {
  title_text_color: "#1b4332",
  sub_title_text_color: "#2d6a4f",
  left_container_settings: {
    left_container_background_color: "#ffffff",
  },
  desc_settings: {
    desc_text_color: "#40916c",
  },
  timer_settings: {
    time_text_color: "#1b4332",
    below_text_color: "#2d6a4f",
    block_background_color: "#e6f4ea",
    block_border_color: "#28a745",
    expired_time_text_color: "#c0392b",
  },
  coupon_settings: {
    border_color: "#28a745",
    coupon_code_text_color: "#1b4332",
    coupon_code_bg_color: "#e6f4ea",
    copied_bg_color: "#28a745",
    copied_text_color: "#fff",
    copied_border_color: "#28a745",
  },
  right_container_settings: {
    background_color: "linear-gradient(135deg, #28a745 0%, #85e085 100%)",
  },
  button_settings: {
    button_text_color: "#fff",
    button_bg_color: "#28a745",
    button_border_color: "#28a745",
  },
  close_icon_settings: {
    color: "#fff",
  },
};

export const themePink = {
  title_text_color: "#7b113a",
  sub_title_text_color: "#b23a48",
  left_container_settings: {
    left_container_background_color: "#fff5f5",
  },
  desc_settings: {
    desc_text_color: "#9d174d",
  },
  timer_settings: {
    time_text_color: "#7b113a",
    below_text_color: "#b23a48",
    block_background_color: "#ffe3e8",
    block_border_color: "#ff5f6d",
    expired_time_text_color: "#c0392b",
  },
  coupon_settings: {
    border_color: "#ff5f6d",
    coupon_code_text_color: "#7b113a",
    coupon_code_bg_color: "#ffe3e8",
    copied_bg_color: "#ff5f6d",
    copied_text_color: "#fff",
    copied_border_color: "#ff5f6d",
  },
  right_container_settings: {
    background_color: "linear-gradient(135deg, #ff5f6d 0%, #ffc371 100%)",
  },
  button_settings: {
    button_text_color: "#fff",
    button_bg_color: "#ff5f6d",
    button_border_color: "#ff5f6d",
  },
  close_icon_settings: {
    color: "#fff",
  },
};

export const themeOrange = {
  title_text_color: "#7c2d12",
  sub_title_text_color: "#b45309",
  left_container_settings: {
    left_container_background_color: "#fffdf7",
  },
  desc_settings: {
    desc_text_color: "#92400e",
  },
  timer_settings: {
    time_text_color: "#7c2d12",
    below_text_color: "#b45309",
    block_background_color: "#fff2e1",
    block_border_color: "#ff7e5f",
    expired_time_text_color: "#c0392b",
  },
  coupon_settings: {
    border_color: "#ff7e5f",
    coupon_code_text_color: "#7c2d12",
    coupon_code_bg_color: "#fff2e1",
    copied_bg_color: "#ff7e5f",
    copied_text_color: "#fff",
    copied_border_color: "#ff7e5f",
  },
  right_container_settings: {
    background_color: "linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)",
  },
  button_settings: {
    button_text_color: "#fff",
    button_bg_color: "#ff7e5f",
    button_border_color: "#ff7e5f",
  },
  close_icon_settings: {
    color: "#fff",
  },
};

// export const themePurple = {
//   title_text_color: "#f3e8ff",
//   sub_title_text_color: "#d6bcfa",
//   left_container_settings: {
//     left_container_background_color: "#2c2c54",
//   },
//   desc_settings: {
//     desc_text_color: "#c4b5fd",
//   },
//   timer_settings: {
//     time_text_color: "#f3e8ff",
//     below_text_color: "#d6bcfa",
//     block_background_color: "#3b1c5d", //
//     block_border_color: "#6a11cb",
//     expired_time_text_color: "#ff6b6b",
//   },
//   coupon_settings: {
//     border_color: "#6a11cb",
//     coupon_code_text_color: "#f3e8ff",
//     coupon_code_bg_color: "#3b1c5d",
//     copied_bg_color: "#6a11cb",
//     copied_text_color: "#fff",
//     copied_border_color: "#6a11cb",
//     //6a11cb, 3b1c5d
//   },
//   right_container_settings: {
//     background_color: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
//   },
//   button_settings: {
//     button_text_color: "#fff",
//     button_bg_color: "#6a11cb",
//     button_border_color: "#6a11cb",
//   },
//   close_icon_settings: {
//     color: "#fff",
//   },
// };

export const themeOriginal = {
  name: "testing",
  title: "testing title",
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
      left_container_background_color: "#fff",
      // bg_image_url: "" // if image is present
    },
    font_styles: "Roboto, sans-serif", // Font changes only in title
    show_desc: true,
    desc_settings: {
      desc_text: "Shop your favorites and enjoy an exclusive discount!",
      desc_align: "left",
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
      button_border_size: 0,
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
