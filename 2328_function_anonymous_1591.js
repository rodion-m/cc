J$6 => {
  var Ja2 = on2();
  var Uj1 = Wa2();
  var W$6 = ["HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512"];
  J$6.ALGORITHMS = W$6;
  J$6.sign = Ja2.sign;
  J$6.verify = Uj1.verify;
  J$6.decode = Uj1.decode;
  J$6.isValid = Uj1.isValid;
  J$6.createSign = function A(B) {
    return new Ja2(B);
  };
  J$6.createVerify = function A(B) {
    return new Uj1(B);
  };
}