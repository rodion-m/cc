(kf8, OS2) => {
  var F71 = EW0();
  var MS2 = {};
  for (let A of Object.keys(F71)) {
    MS2[F71[A]] = A;
  }
  var QQ = {
    rgb: {
      channels: 3,
      labels: "rgb"
    },
    hsl: {
      channels: 3,
      labels: "hsl"
    },
    hsv: {
      channels: 3,
      labels: "hsv"
    },
    hwb: {
      channels: 3,
      labels: "hwb"
    },
    cmyk: {
      channels: 4,
      labels: "cmyk"
    },
    xyz: {
      channels: 3,
      labels: "xyz"
    },
    lab: {
      channels: 3,
      labels: "lab"
    },
    lch: {
      channels: 3,
      labels: "lch"
    },
    hex: {
      channels: 1,
      labels: ["hex"]
    },
    keyword: {
      channels: 1,
      labels: ["keyword"]
    },
    ansi16: {
      channels: 1,
      labels: ["ansi16"]
    },
    ansi256: {
      channels: 1,
      labels: ["ansi256"]
    },
    hcg: {
      channels: 3,
      labels: ["h", "c", "g"]
    },
    apple: {
      channels: 3,
      labels: ["r16", "g16", "b16"]
    },
    gray: {
      channels: 1,
      labels: ["gray"]
    }
  };
  OS2.exports = QQ;
  for (let A of Object.keys(QQ)) {
    if (!("channels" in QQ[A])) {
      throw new Error("missing channels property: " + A);
    }
    if (!("labels" in QQ[A])) {
      throw new Error("missing channel labels property: " + A);
    }
    if (QQ[A].labels.length !== QQ[A].channels) {
      throw new Error("channel and label counts mismatch: " + A);
    }
    let {
      channels: B,
      labels: Q
    } = QQ[A];
    delete QQ[A].channels;
    delete QQ[A].labels;
    Object.defineProperty(QQ[A], "channels", {
      value: B
    });
    Object.defineProperty(QQ[A], "labels", {
      value: Q
    });
  }
  QQ.rgb.hsl = function (A) {
    let B = A[0] / 255;
    let Q = A[1] / 255;
    let Z = A[2] / 255;
    let G = Math.min(B, Q, Z);
    let Y = Math.max(B, Q, Z);
    let I = Y - G;
    let W;
    let J;
    if (Y === G) {
      W = 0;
    } else if (B === Y) {
      W = (Q - Z) / I;
    } else if (Q === Y) {
      W = 2 + (Z - B) / I;
    } else if (Z === Y) {
      W = 4 + (B - Q) / I;
    }
    W = Math.min(W * 60, 360);
    if (W < 0) {
      W += 360;
    }
    let X = (G + Y) / 2;
    if (Y === G) {
      J = 0;
    } else if (X <= 0.5) {
      J = I / (Y + G);
    } else {
      J = I / (2 - Y - G);
    }
    return [W, J * 100, X * 100];
  };
  QQ.rgb.hsv = function (A) {
    let B;
    let Q;
    let Z;
    let G;
    let Y;
    let I = A[0] / 255;
    let W = A[1] / 255;
    let J = A[2] / 255;
    let X = Math.max(I, W, J);
    let F = X - Math.min(I, W, J);
    let V = function (K) {
      return (X - K) / 6 / F + 0.5;
    };
    if (F === 0) {
      G = 0;
      Y = 0;
    } else {
      Y = F / X;
      B = V(I);
      Q = V(W);
      Z = V(J);
      if (I === X) {
        G = Z - Q;
      } else if (W === X) {
        G = 0.3333333333333333 + B - Z;
      } else if (J === X) {
        G = 0.6666666666666666 + Q - B;
      }
      if (G < 0) {
        G += 1;
      } else if (G > 1) {
        G -= 1;
      }
    }
    return [G * 360, Y * 100, X * 100];
  };
  QQ.rgb.hwb = function (A) {
    let B = A[0];
    let Q = A[1];
    let Z = A[2];
    let G = QQ.rgb.hsl(A)[0];
    let Y = Math.min(B, Math.min(Q, Z)) * 0.00392156862745098;
    Z = 1 - Math.max(B, Math.max(Q, Z)) * 0.00392156862745098;
    return [G, Y * 100, Z * 100];
  };
  QQ.rgb.cmyk = function (A) {
    let B = A[0] / 255;
    let Q = A[1] / 255;
    let Z = A[2] / 255;
    let G = Math.min(1 - B, 1 - Q, 1 - Z);
    let Y = (1 - B - G) / (1 - G) || 0;
    let I = (1 - Q - G) / (1 - G) || 0;
    let W = (1 - Z - G) / (1 - G) || 0;
    return [Y * 100, I * 100, W * 100, G * 100];
  };
  function TA6(A, B) {
    return (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2;
  }
  QQ.rgb.keyword = function (A) {
    let B = MS2[A];
    if (B) {
      return B;
    }
    let Q = Infinity;
    let Z;
    for (let G of Object.keys(F71)) {
      let Y = F71[G];
      let I = TA6(A, Y);
      if (I < Q) {
        Q = I;
        Z = G;
      }
    }
    return Z;
  };
  QQ.keyword.rgb = function (A) {
    return F71[A];
  };
  QQ.rgb.xyz = function (A) {
    let B = A[0] / 255;
    let Q = A[1] / 255;
    let Z = A[2] / 255;
    B = B > 0.04045 ? ((B + 0.055) / 1.055) ** 2.4 : B / 12.92;
    Q = Q > 0.04045 ? ((Q + 0.055) / 1.055) ** 2.4 : Q / 12.92;
    Z = Z > 0.04045 ? ((Z + 0.055) / 1.055) ** 2.4 : Z / 12.92;
    let G = B * 0.4124 + Q * 0.3576 + Z * 0.1805;
    let Y = B * 0.2126 + Q * 0.7152 + Z * 0.0722;
    let I = B * 0.0193 + Q * 0.1192 + Z * 0.9505;
    return [G * 100, Y * 100, I * 100];
  };
  QQ.rgb.lab = function (A) {
    let B = QQ.rgb.xyz(A);
    let Q = B[0];
    let Z = B[1];
    let G = B[2];
    Q /= 95.047;
    Z /= 100;
    G /= 108.883;
    Q = Q > 0.008856 ? Q ** 0.3333333333333333 : Q * 7.787 + 0.13793103448275862;
    Z = Z > 0.008856 ? Z ** 0.3333333333333333 : Z * 7.787 + 0.13793103448275862;
    G = G > 0.008856 ? G ** 0.3333333333333333 : G * 7.787 + 0.13793103448275862;
    let Y = Z * 116 - 16;
    let I = (Q - Z) * 500;
    let W = (Z - G) * 200;
    return [Y, I, W];
  };
  QQ.hsl.rgb = function (A) {
    let B = A[0] / 360;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G;
    let Y;
    let I;
    if (Q === 0) {
      I = Z * 255;
      return [I, I, I];
    }
    if (Z < 0.5) {
      G = Z * (1 + Q);
    } else {
      G = Z + Q - Z * Q;
    }
    let W = Z * 2 - G;
    let J = [0, 0, 0];
    for (let X = 0; X < 3; X++) {
      Y = B + -(X - 1) * 0.3333333333333333;
      if (Y < 0) {
        Y++;
      }
      if (Y > 1) {
        Y--;
      }
      if (Y * 6 < 1) {
        I = W + (G - W) * 6 * Y;
      } else if (Y * 2 < 1) {
        I = G;
      } else if (Y * 3 < 2) {
        I = W + (G - W) * (0.6666666666666666 - Y) * 6;
      } else {
        I = W;
      }
      J[X] = I * 255;
    }
    return J;
  };
  QQ.hsl.hsv = function (A) {
    let B = A[0];
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G = Q;
    let Y = Math.max(Z, 0.01);
    Z *= 2;
    Q *= Z <= 1 ? Z : 2 - Z;
    G *= Y <= 1 ? Y : 2 - Y;
    let I = (Z + Q) / 2;
    let W = Z === 0 ? G * 2 / (Y + G) : Q * 2 / (Z + Q);
    return [B, W * 100, I * 100];
  };
  QQ.hsv.rgb = function (A) {
    let B = A[0] / 60;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G = Math.floor(B) % 6;
    let Y = B - Math.floor(B);
    let I = Z * 255 * (1 - Q);
    let W = Z * 255 * (1 - Q * Y);
    let J = Z * 255 * (1 - Q * (1 - Y));
    Z *= 255;
    switch (G) {
      case 0:
        return [Z, J, I];
      case 1:
        return [W, Z, I];
      case 2:
        return [I, Z, J];
      case 3:
        return [I, W, Z];
      case 4:
        return [J, I, Z];
      case 5:
        return [Z, I, W];
    }
  };
  QQ.hsv.hsl = function (A) {
    let B = A[0];
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G = Math.max(Z, 0.01);
    let Y;
    let I;
    I = (2 - Q) * Z;
    let W = (2 - Q) * G;
    Y = Q * G;
    Y /= W <= 1 ? W : 2 - W;
    Y = Y || 0;
    I /= 2;
    return [B, Y * 100, I * 100];
  };
  QQ.hwb.rgb = function (A) {
    let B = A[0] / 360;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G = Q + Z;
    let Y;
    if (G > 1) {
      Q /= G;
      Z /= G;
    }
    let I = Math.floor(B * 6);
    let W = 1 - Z;
    Y = B * 6 - I;
    if ((I & 1) !== 0) {
      Y = 1 - Y;
    }
    let J = Q + Y * (W - Q);
    let X;
    let F;
    let V;
    switch (I) {
      default:
      case 6:
      case 0:
        X = W;
        F = J;
        V = Q;
        break;
      case 1:
        X = J;
        F = W;
        V = Q;
        break;
      case 2:
        X = Q;
        F = W;
        V = J;
        break;
      case 3:
        X = Q;
        F = J;
        V = W;
        break;
      case 4:
        X = J;
        F = Q;
        V = W;
        break;
      case 5:
        X = W;
        F = Q;
        V = J;
        break;
    }
    return [X * 255, F * 255, V * 255];
  };
  QQ.cmyk.rgb = function (A) {
    let B = A[0] / 100;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G = A[3] / 100;
    let Y = 1 - Math.min(1, B * (1 - G) + G);
    let I = 1 - Math.min(1, Q * (1 - G) + G);
    let W = 1 - Math.min(1, Z * (1 - G) + G);
    return [Y * 255, I * 255, W * 255];
  };
  QQ.xyz.rgb = function (A) {
    let B = A[0] / 100;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    let G;
    let Y;
    let I;
    G = B * 3.2406 + Q * -1.5372 + Z * -0.4986;
    Y = B * -0.9689 + Q * 1.8758 + Z * 0.0415;
    I = B * 0.0557 + Q * -0.204 + Z * 1.057;
    G = G > 0.0031308 ? G ** 0.4166666666666667 * 1.055 - 0.055 : G * 12.92;
    Y = Y > 0.0031308 ? Y ** 0.4166666666666667 * 1.055 - 0.055 : Y * 12.92;
    I = I > 0.0031308 ? I ** 0.4166666666666667 * 1.055 - 0.055 : I * 12.92;
    G = Math.min(Math.max(0, G), 1);
    Y = Math.min(Math.max(0, Y), 1);
    I = Math.min(Math.max(0, I), 1);
    return [G * 255, Y * 255, I * 255];
  };
  QQ.xyz.lab = function (A) {
    let B = A[0];
    let Q = A[1];
    let Z = A[2];
    B /= 95.047;
    Q /= 100;
    Z /= 108.883;
    B = B > 0.008856 ? B ** 0.3333333333333333 : B * 7.787 + 0.13793103448275862;
    Q = Q > 0.008856 ? Q ** 0.3333333333333333 : Q * 7.787 + 0.13793103448275862;
    Z = Z > 0.008856 ? Z ** 0.3333333333333333 : Z * 7.787 + 0.13793103448275862;
    let G = Q * 116 - 16;
    let Y = (B - Q) * 500;
    let I = (Q - Z) * 200;
    return [G, Y, I];
  };
  QQ.lab.xyz = function (A) {
    let B = A[0];
    let Q = A[1];
    let Z = A[2];
    let G;
    let Y;
    let I;
    Y = (B + 16) / 116;
    G = Q / 500 + Y;
    I = Y - Z / 200;
    let W = Y ** 3;
    let J = G ** 3;
    let X = I ** 3;
    Y = W > 0.008856 ? W : (Y - 0.13793103448275862) / 7.787;
    G = J > 0.008856 ? J : (G - 0.13793103448275862) / 7.787;
    I = X > 0.008856 ? X : (I - 0.13793103448275862) / 7.787;
    G *= 95.047;
    Y *= 100;
    I *= 108.883;
    return [G, Y, I];
  };
  QQ.lab.lch = function (A) {
    let B = A[0];
    let Q = A[1];
    let Z = A[2];
    let G;
    G = Math.atan2(Z, Q) * 360 / 2 / Math.PI;
    if (G < 0) {
      G += 360;
    }
    let I = Math.sqrt(Q * Q + Z * Z);
    return [B, I, G];
  };
  QQ.lch.lab = function (A) {
    let B = A[0];
    let Q = A[1];
    let G = A[2] / 360 * 2 * Math.PI;
    let Y = Q * Math.cos(G);
    let I = Q * Math.sin(G);
    return [B, Y, I];
  };
  QQ.rgb.ansi16 = function (A, B = null) {
    let [Q, Z, G] = A;
    let Y = B === null ? QQ.rgb.hsv(A)[2] : B;
    Y = Math.round(Y / 50);
    if (Y === 0) {
      return 30;
    }
    let I = 30 + (Math.round(G / 255) << 2 | Math.round(Z / 255) << 1 | Math.round(Q / 255));
    if (Y === 2) {
      I += 60;
    }
    return I;
  };
  QQ.hsv.ansi16 = function (A) {
    return QQ.rgb.ansi16(QQ.hsv.rgb(A), A[2]);
  };
  QQ.rgb.ansi256 = function (A) {
    let B = A[0];
    let Q = A[1];
    let Z = A[2];
    if (B === Q && Q === Z) {
      if (B < 8) {
        return 16;
      }
      if (B > 248) {
        return 231;
      }
      return Math.round((B - 8) / 247 * 24) + 232;
    }
    return 16 + Math.round(B / 255 * 5) * 36 + Math.round(Q / 255 * 5) * 6 + Math.round(Z / 255 * 5);
  };
  QQ.ansi16.rgb = function (A) {
    let B = A % 10;
    if (B === 0 || B === 7) {
      if (A > 50) {
        B += 3.5;
      }
      B = B / 10.5 * 255;
      return [B, B, B];
    }
    let Q = (~~(A > 50) + 1) * 0.5;
    let Z = (B & 1) * Q * 255;
    let G = (B >> 1 & 1) * Q * 255;
    let Y = (B >> 2 & 1) * Q * 255;
    return [Z, G, Y];
  };
  QQ.ansi256.rgb = function (A) {
    if (A >= 232) {
      let Y = (A - 232) * 10 + 8;
      return [Y, Y, Y];
    }
    A -= 16;
    let B;
    let Q = Math.floor(A / 36) / 5 * 255;
    let Z = Math.floor((B = A % 36) / 6) / 5 * 255;
    let G = B % 6 / 5 * 255;
    return [Q, Z, G];
  };
  QQ.rgb.hex = function (A) {
    let Q = (((Math.round(A[0]) & 255) << 16) + ((Math.round(A[1]) & 255) << 8) + (Math.round(A[2]) & 255)).toString(16).toUpperCase();
    return "000000".substring(Q.length) + Q;
  };
  QQ.hex.rgb = function (A) {
    let B = A.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
    if (!B) {
      return [0, 0, 0];
    }
    let Q = B[0];
    if (B[0].length === 3) {
      Q = Q.split("").map(W => {
        return W + W;
      }).join("");
    }
    let Z = parseInt(Q, 16);
    let G = Z >> 16 & 255;
    let Y = Z >> 8 & 255;
    let I = Z & 255;
    return [G, Y, I];
  };
  QQ.rgb.hcg = function (A) {
    let B = A[0] / 255;
    let Q = A[1] / 255;
    let Z = A[2] / 255;
    let G = Math.max(Math.max(B, Q), Z);
    let Y = Math.min(Math.min(B, Q), Z);
    let I = G - Y;
    let W;
    let J;
    if (I < 1) {
      W = Y / (1 - I);
    } else {
      W = 0;
    }
    if (I <= 0) {
      J = 0;
    } else if (G === B) {
      J = (Q - Z) / I % 6;
    } else if (G === Q) {
      J = 2 + (Z - B) / I;
    } else {
      J = 4 + (B - Q) / I;
    }
    J /= 6;
    J %= 1;
    return [J * 360, I * 100, W * 100];
  };
  QQ.hsl.hcg = function (A) {
    let B = A[1] / 100;
    let Q = A[2] / 100;
    let Z = Q < 0.5 ? B * 2 * Q : B * 2 * (1 - Q);
    let G = 0;
    if (Z < 1) {
      G = (Q - Z * 0.5) / (1 - Z);
    }
    return [A[0], Z * 100, G * 100];
  };
  QQ.hsv.hcg = function (A) {
    let B = A[1] / 100;
    let Q = A[2] / 100;
    let Z = B * Q;
    let G = 0;
    if (Z < 1) {
      G = (Q - Z) / (1 - Z);
    }
    return [A[0], Z * 100, G * 100];
  };
  QQ.hcg.rgb = function (A) {
    let B = A[0] / 360;
    let Q = A[1] / 100;
    let Z = A[2] / 100;
    if (Q === 0) {
      return [Z * 255, Z * 255, Z * 255];
    }
    let G = [0, 0, 0];
    let Y = B % 1 * 6;
    let I = Y % 1;
    let W = 1 - I;
    let J = 0;
    switch (Math.floor(Y)) {
      case 0:
        G[0] = 1;
        G[1] = I;
        G[2] = 0;
        break;
      case 1:
        G[0] = W;
        G[1] = 1;
        G[2] = 0;
        break;
      case 2:
        G[0] = 0;
        G[1] = 1;
        G[2] = I;
        break;
      case 3:
        G[0] = 0;
        G[1] = W;
        G[2] = 1;
        break;
      case 4:
        G[0] = I;
        G[1] = 0;
        G[2] = 1;
        break;
      default:
        G[0] = 1;
        G[1] = 0;
        G[2] = W;
    }
    J = (1 - Q) * Z;
    return [(Q * G[0] + J) * 255, (Q * G[1] + J) * 255, (Q * G[2] + J) * 255];
  };
  QQ.hcg.hsv = function (A) {
    let B = A[1] / 100;
    let Q = A[2] / 100;
    let Z = B + Q * (1 - B);
    let G = 0;
    if (Z > 0) {
      G = B / Z;
    }
    return [A[0], G * 100, Z * 100];
  };
  QQ.hcg.hsl = function (A) {
    let B = A[1] / 100;
    let Z = A[2] / 100 * (1 - B) + B * 0.5;
    let G = 0;
    if (Z > 0 && Z < 0.5) {
      G = B / (Z * 2);
    } else if (Z >= 0.5 && Z < 1) {
      G = B / ((1 - Z) * 2);
    }
    return [A[0], G * 100, Z * 100];
  };
  QQ.hcg.hwb = function (A) {
    let B = A[1] / 100;
    let Q = A[2] / 100;
    let Z = B + Q * (1 - B);
    return [A[0], (Z - B) * 100, (1 - Z) * 100];
  };
  QQ.hwb.hcg = function (A) {
    let B = A[1] / 100;
    let Z = 1 - A[2] / 100;
    let G = Z - B;
    let Y = 0;
    if (G < 1) {
      Y = (Z - G) / (1 - G);
    }
    return [A[0], G * 100, Y * 100];
  };
  QQ.apple.rgb = function (A) {
    return [A[0] / 65535 * 255, A[1] / 65535 * 255, A[2] / 65535 * 255];
  };
  QQ.rgb.apple = function (A) {
    return [A[0] / 255 * 65535, A[1] / 255 * 65535, A[2] / 255 * 65535];
  };
  QQ.gray.rgb = function (A) {
    return [A[0] / 100 * 255, A[0] / 100 * 255, A[0] / 100 * 255];
  };
  QQ.gray.hsl = function (A) {
    return [0, 0, A[0]];
  };
  QQ.gray.hsv = QQ.gray.hsl;
  QQ.gray.hwb = function (A) {
    return [0, 100, A[0]];
  };
  QQ.gray.cmyk = function (A) {
    return [0, 0, 0, A[0]];
  };
  QQ.gray.lab = function (A) {
    return [A[0], 0, 0];
  };
  QQ.gray.hex = function (A) {
    let B = Math.round(A[0] / 100 * 255) & 255;
    let Z = ((B << 16) + (B << 8) + B).toString(16).toUpperCase();
    return "000000".substring(Z.length) + Z;
  };
  QQ.rgb.gray = function (A) {
    return [(A[0] + A[1] + A[2]) / 3 / 255 * 100];
  };
}