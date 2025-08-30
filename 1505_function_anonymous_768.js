(N38, rJA) => {
  rJA.exports = function A(B) {
    return B.map(function (Q) {
      if (Q === "") {
        return "''";
      }
      if (Q && typeof Q === "object") {
        return Q.op.replace(/(.)/g, "\\$1");
      }
      if (/["\s\\]/.test(Q) && !/'/.test(Q)) {
        return "'" + Q.replace(/(['])/g, "\\$1") + "'";
      }
      if (/["'\s]/.test(Q)) {
        return "\"" + Q.replace(/(["\\$`!])/g, "\\$1") + "\"";
      }
      return String(Q).replace(/([A-Za-z]:)?([#!"$&'()*,:;<=>?@[\\\]^`{|}])/g, "$1\\$2");
    }).join(" ");
  };
}