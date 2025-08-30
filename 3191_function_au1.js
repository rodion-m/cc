function au1() {
  let {
    caseless: A
  } = ry0(this) && this || {};
  let B = {};
  let Q = (Z, G) => {
    let Y = A && sy0(B, G) || G;
    if (YX1(B[Y]) && YX1(Z)) {
      B[Y] = au1(B[Y], Z);
    } else if (YX1(Z)) {
      B[Y] = au1({}, Z);
    } else if (ac(Z)) {
      B[Y] = Z.slice();
    } else {
      B[Y] = Z;
    }
  };
  for (let Z = 0, G = arguments.length; Z < G; Z++) {
    if (arguments[Z]) {
      Q21(arguments[Z], Q);
    }
  }
  return B;
}