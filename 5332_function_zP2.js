(A = "") => {
  let B;
  let Q = {
    name: "",
    fn: false,
    ctrl: false,
    meta: false,
    shift: false,
    option: false,
    sequence: A,
    raw: A,
    isPasted: false
  };
  Q.sequence = Q.sequence || A || Q.name;
  if (A === "\r") {
    Q.raw = undefined;
    Q.name = "return";
  } else if (A === `
`) {
    Q.name = "enter";
  } else if (A === "\t") {
    Q.name = "tab";
  } else if (A === "\b" || A === "\b") {
    Q.name = "backspace";
    Q.meta = A.charAt(0) === "";
  } else if (A === "" || A === "") {
    Q.name = "backspace";
    Q.meta = A.charAt(0) === "";
  } else if (A === "" || A === "") {
    Q.name = "escape";
    Q.meta = A.length === 2;
  } else if (A === " " || A === " ") {
    Q.name = "space";
    Q.meta = A.length === 2;
  } else if (A === "") {
    Q.name = "_";
    Q.ctrl = true;
  } else if (A <= "" && A.length === 1) {
    Q.name = String.fromCharCode(A.charCodeAt(0) + 97 - 1);
    Q.ctrl = true;
  } else if (A.length === 1 && A >= "0" && A <= "9") {
    Q.name = "number";
  } else if (A.length === 1 && A >= "a" && A <= "z") {
    Q.name = A;
  } else if (A.length === 1 && A >= "A" && A <= "Z") {
    Q.name = A.toLowerCase();
    Q.shift = true;
  } else if (B = t16.exec(A)) {
    Q.meta = true;
    Q.shift = /^[A-Z]$/.test(B[1]);
  } else if (B = e16.exec(A)) {
    let Z = [...A];
    if (Z[0] === "" && Z[1] === "") {
      Q.option = true;
    }
    let G = [B[1], B[2], B[4], B[6]].filter(Boolean).join("");
    let Y = (B[3] || B[5] || 1) - 1;
    Q.ctrl = !!(Y & 4);
    Q.meta = !!(Y & 10);
    Q.shift = !!(Y & 1);
    Q.code = G;
    Q.name = UP2[G];
    Q.shift = Y06(G) || Q.shift;
    Q.ctrl = I06(G) || Q.ctrl;
  }
  if (Q.raw === "b") {
    Q.meta = true;
    Q.name = "left";
  } else if (Q.raw === "f") {
    Q.meta = true;
    Q.name = "right";
  }
  switch (A) {
    case "[1~":
      return {
        name: "home",
        ctrl: false,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[4~":
      return {
        name: "end",
        ctrl: false,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[5~":
      return {
        name: "pageup",
        ctrl: false,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[6~":
      return {
        name: "pagedown",
        ctrl: false,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[1;5D":
      return {
        name: "left",
        ctrl: true,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[1;5C":
      return {
        name: "right",
        ctrl: true,
        meta: false,
        shift: false,
        option: false,
        fn: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[1~":
      return {
        name: "left",
        ctrl: true,
        fn: true,
        meta: false,
        shift: false,
        option: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
    case "[4~":
      return {
        name: "right",
        ctrl: true,
        fn: true,
        meta: false,
        shift: false,
        option: false,
        sequence: A,
        raw: A,
        isPasted: false
      };
  }
  return Q;
}