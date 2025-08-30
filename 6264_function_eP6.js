function eP6(A) {
  switch (A.output_type) {
    case "stream":
      return {
        output_type: A.output_type,
        text: rH0(A.text)
      };
    case "execute_result":
    case "display_data":
      return {
        output_type: A.output_type,
        text: rH0(A.data?.["text/plain"]),
        image: A.data && tP6(A.data)
      };
    case "error":
      return {
        output_type: A.output_type,
        text: rH0(`${A.ename}: ${A.evalue}
${A.traceback.join(`
`)}`)
      };
  }
}