(A, {
  windowsPathsNoEscape: B = false
} = {}) => {
  if (B) {
    return A.replace(/\[([^\/\\])\]/g, "$1");
  } else {
    return A.replace(/((?!\\).|^)\[([^\/\\])\]/g, "$1$2").replace(/\\([^\/])/g, "$1");
  }
}