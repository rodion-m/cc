function V9Q(A, B) {
  if (A.beforeRedirects.proxy) {
    A.beforeRedirects.proxy(A);
  }
  if (A.beforeRedirects.config) {
    A.beforeRedirects.config(A, B);
  }
}