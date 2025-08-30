(ho5, lr0) => {
  var $vQ = cr0();
  lr0.exports = (A = "") => {
    let B = A.match($vQ);
    if (!B) {
      return null;
    }
    let [Q, Z] = B[0].replace(/#! ?/, "").split(" ");
    let G = Q.split("/").pop();
    if (G === "env") {
      return Z;
    }
    if (Z) {
      return `${G} ${Z}`;
    } else {
      return G;
    }
  };
}