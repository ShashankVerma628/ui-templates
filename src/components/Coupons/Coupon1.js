import React, { useState } from "react";
import { getTemplateSettings } from "../../utils/constants";

const Coupon1 = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const code = getTemplateSettings(data, "coupon_code_text", "COUPONCODE");
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);

      // revert back after 1.5s
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div
      onClick={handleCopy}
      style={{
        border: `${copied ? getTemplateSettings(data, "copied_border_size",1): getTemplateSettings(data, "border_size", 1) }px 
                 ${copied ? getTemplateSettings(data,"copied_border_type", "solid") : getTemplateSettings(data, "border_type", "dashed")} 
                 ${copied ? getTemplateSettings(data, "copied_border_color", "red") : getTemplateSettings(data, "border_color", "#000")}`,
        padding: `${getTemplateSettings(data, "padding_vertical", 10)}px 
                  ${getTemplateSettings(data, "padding_horizontal", 20)}px`,
        color: copied ? getTemplateSettings(data, "copied_text_color", "#fff") :getTemplateSettings(data, "text_color", "#000"),
        backgroundColor: getTemplateSettings(
          data,
          "background_color",
          "transparent"
        ),
        width: "100%",
        fontSize: getTemplateSettings(data, "font_size", 16),
        textAlign: "center",
        fontWeight: "500",
        letterSpacing: "1px",
        borderRadius: "4px",
        cursor: "pointer",
        userSelect: "none",
        transition: "all 0.3s ease",
        transform: copied ? "scale(1.05)" : "scale(1)",
        background:
          copied ? getTemplateSettings(data, "copied_bg_color", "#4caf50") : getTemplateSettings(data, "coupon_code_bg_color" , "#000"),
        color: copied ? getTemplateSettings(data,"copied_text_color", "#fff") : getTemplateSettings(data, "coupon_code_text_color", "#000"),
      }}
    >
      {copied
        ? getTemplateSettings(data,"copied_text", "COPIED!!!")
        : getTemplateSettings(data, "coupon_code_text", "COUPONCODE")}
    </div>
  );
};

export default Coupon1;
