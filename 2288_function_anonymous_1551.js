(Gn8, vp2) => {
  var ZM = A => A !== null && typeof A === "object" && typeof A.pipe === "function";
  ZM.writable = A => ZM(A) && A.writable !== false && typeof A._write === "function" && typeof A._writableState === "object";
  ZM.readable = A => ZM(A) && A.readable !== false && typeof A._read === "function" && typeof A._readableState === "object";
  ZM.duplex = A => ZM.writable(A) && ZM.readable(A);
  ZM.transform = A => ZM.duplex(A) && typeof A._transform === "function";
  vp2.exports = ZM;
}