async function w9B(A, B = LM) {
  let Q = {
    ...MM(undefined),
    hook_event_name: "Notification",
    message: A.message,
    title: A.title
  };
  await dC0(Q, undefined, undefined, B);
}