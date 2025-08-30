function () {
  var A = /[^.]+$/.exec(DJ1 && DJ1.keys && DJ1.keys.IE_PROTO || "");
  if (A) {
    return "Symbol(src)_1." + A;
  } else {
    return "";
  }
}