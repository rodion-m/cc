async function VuB(A, B, Q, Z, G = []) {
  if (!rI1(A, Q)) {
    throw new FN(`Unknown command: ${A}`);
  }
  let Y = sv(A, Q);
  if (Y.type !== "prompt") {
    throw new Error(`Unexpected ${Y.type} command. Expected 'prompt' command. Use /${A} directly in the main conversation.`);
  }
  return KuB(Y, B, Z, G);
}