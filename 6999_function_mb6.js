function mb6(A) {
  return A.type === "assistant" && A.isApiErrorMessage === true && A.message.model === "<synthetic>";
}