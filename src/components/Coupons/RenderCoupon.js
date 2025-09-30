import React from "react";
import Coupon1 from "./Coupon1";

const RenderCoupon = ({ type = "type_1", data, ...props }) => {
  return (
    <>{type === "type_1" && <Coupon1 type={type} data={data} {...props} />}</>
  );
};

export default RenderCoupon;
