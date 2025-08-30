function WD1(A, B = {}) {
  let {
    style: Q = "narrow",
    numeric: Z = "always",
    now: G = new Date()
  } = B;
  let Y = A.getTime() - G.getTime();
  let I = Math.trunc(Y / 1000);
  let W = [{
    unit: "year",
    seconds: 31536000,
    shortUnit: "y"
  }, {
    unit: "month",
    seconds: 2592000,
    shortUnit: "mo"
  }, {
    unit: "week",
    seconds: 604800,
    shortUnit: "w"
  }, {
    unit: "day",
    seconds: 86400,
    shortUnit: "d"
  }, {
    unit: "hour",
    seconds: 3600,
    shortUnit: "h"
  }, {
    unit: "minute",
    seconds: 60,
    shortUnit: "m"
  }, {
    unit: "second",
    seconds: 1,
    shortUnit: "s"
  }];
  for (let {
    unit: X,
    seconds: F,
    shortUnit: V
  } of W) {
    if (Math.abs(I) >= F) {
      let K = Math.trunc(I / F);
      if (Q === "narrow" && F < 86400) {
        if (I < 0) {
          return `${Math.abs(K)}${V} ago`;
        } else {
          return `in ${K}${V}`;
        }
      }
      return new Intl.RelativeTimeFormat("en", {
        style: "long",
        numeric: Z
      }).format(K, X);
    }
  }
  if (Q === "narrow") {
    if (I <= 0) {
      return "0s ago";
    } else {
      return "in 0s";
    }
  }
  return new Intl.RelativeTimeFormat("en", {
    style: Q,
    numeric: Z
  }).format(0, "second");
}