A => {
  let B = "";
  A.map(Q => {
    switch (Q.type) {
      case "string":
        B += "\"" + Q.value + "\"";
        break;
      default:
        B += Q.value;
        break;
    }
  });
  return B;
}