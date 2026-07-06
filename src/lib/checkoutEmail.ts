export const resolveCheckoutEmail = (
  search: string,
  storedEmail?: string,
): string => {
  const fromUrl = new URLSearchParams(search).get("email");
  if (fromUrl?.trim()) return fromUrl.trim();
  if (storedEmail?.trim()) return storedEmail.trim();
  return "";
};

export const buildCheckoutRedirectUrl = (
  redirect: string,
  options: {
    search: string;
    email?: string;
    couponCode?: string;
  },
): string => {
  const redirectUrl = new URL(redirect, window.location.origin);
  const params = new URLSearchParams(redirectUrl.search);

  new URLSearchParams(options.search.replace(/^\?/, "")).forEach((value, key) => {
    params.set(key, value);
  });

  if (options.email?.trim()) {
    params.set("email", options.email.trim());
  }

  if (options.couponCode?.trim()) {
    params.set("coupon", options.couponCode.trim());
  }

  redirectUrl.search = params.toString();
  return redirectUrl.toString();
};
