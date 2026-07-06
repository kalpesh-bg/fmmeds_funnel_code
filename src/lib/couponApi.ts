import axios from "axios";

const CHECK_COUPONS_V3_URL =
  "https://panel.whitelabelmd.com/wlmdbackend/api/check_coupons_v3";

const SITE_ID = Number(import.meta.env.VITE_SITE_ID) || 211;

export type CheckCouponV3Params = {
  promoCode: string;
  productId: string | number;
  email: string;
};

export const getCouponProductId = (product: {
  product_id?: number;
}) => product?.product_id;

export const checkCouponV3 = async ({
  promoCode,
  productId,
  email,
}: CheckCouponV3Params) => {
  const response = await axios.post(CHECK_COUPONS_V3_URL, {
    site_id: SITE_ID,
    promo_codes: promoCode.trim(),
    product_id: productId,
    email: email.trim(),
  });

  return response.data;
};
