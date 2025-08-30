(Sf8, DS2) => {
  DS2.exports = function A(B) {
    if (!B || typeof B === "string") {
      return false;
    }
    return B instanceof Array || Array.isArray(B) || B.length >= 0 && (B.splice instanceof Function || Object.getOwnPropertyDescriptor(B, B.length - 1) && B.constructor.name !== "String");
  };
}