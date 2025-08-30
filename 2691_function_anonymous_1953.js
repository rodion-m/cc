vEB => {
  Object.defineProperty(vEB, "__esModule", {
    value: true
  });
  vEB.getErrorMessage = p95;
  vEB.getErrorCode = i95;
  function p95(A) {
    if (A instanceof Error) {
      return A.message;
    } else {
      return String(A);
    }
  }
  function i95(A) {
    if (typeof A === "object" && A !== null && "code" in A && typeof A.code === "number") {
      return A.code;
    } else {
      return null;
    }
  }
}