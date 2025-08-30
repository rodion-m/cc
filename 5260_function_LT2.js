function LT2(A) {
  switch (A) {
    case "light":
      return V16;
    case "light-ansi":
      return K16;
    case "dark-ansi":
      return H16;
    case "light-daltonized":
      return z16;
    case "dark-daltonized":
      return C16;
    default:
      return D16;
  }
}