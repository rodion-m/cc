({
  headers: A,
  body: B
}) => {
  return {
    bodyHeaders: {
      "content-type": "application/json"
    },
    body: JSON.stringify(B)
  };
}