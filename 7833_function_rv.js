function rv({
  title: A,
  titleColor: B = "text",
  borderColor: Q = "suggestion",
  children: Z,
  subtitle: G
}) {
  return Yq.createElement(k, {
    borderStyle: "round",
    borderColor: Q,
    flexDirection: "column"
  }, Yq.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, Yq.createElement(O, {
    bold: true,
    color: B
  }, A), G && Yq.createElement(O, {
    color: "secondaryText"
  }, G)), Yq.createElement(k, {
    paddingX: 1,
    flexDirection: "column"
  }, Z));
}