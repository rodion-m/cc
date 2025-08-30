function FS6(A, B) {
  switch (B) {
    case "png":
      return A.png({
        compressionLevel: 9,
        palette: true
      });
    case "jpeg":
    case "jpg":
      return A.jpeg({
        quality: 80
      });
    case "webp":
      return A.webp({
        quality: 80
      });
    default:
      return A;
  }
}