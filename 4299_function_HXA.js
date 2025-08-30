function HXA(A) {
  let B = "[0-5]\\d";
  if (A.precision) {
    B = `${B}\\.\\d{${A.precision}}`;
  } else if (A.precision == null) {
    B = `${B}(\\.\\d+)?`;
  }
  let Q = A.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${B})${Q}`;
}