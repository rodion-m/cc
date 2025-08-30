function Uh(A) {
  let B = J91(A) ? A : X91(BA(), A);
  let Q = M1();
  let Z = String.fromCharCode(8239);
  let G = /^(.+)([ \u202F])(AM|PM)(\.png)$/;
  let Y = Ro1(B).match(G);
  if (Y) {
    if (Q.existsSync(B)) {
      return B;
    }
    let I = Y[2];
    let W = I === " " ? Z : " ";
    let J = B.replace(`${I}${Y[3]}${Y[4]}`, `${W}${Y[3]}${Y[4]}`);
    if (Q.existsSync(J)) {
      return J;
    }
  }
  return B;
}