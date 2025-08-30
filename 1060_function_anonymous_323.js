(vo5, vp1) => {
  var vr0 = (A = {}) => {
    let B = A.env || process.env;
    if ((A.platform || process.platform) !== "win32") {
      return "PATH";
    }
    return Object.keys(B).reverse().find(Z => Z.toUpperCase() === "PATH") || "Path";
  };
  vp1.exports = vr0;
  vp1.exports.default = vr0;
}