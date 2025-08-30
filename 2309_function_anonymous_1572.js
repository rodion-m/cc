ai2 => {
  Object.defineProperty(ai2, "__esModule", {
    value: true
  });
  ai2.validate = aU6;
  function aU6(A) {
    let B = [{
      invalid: "uri",
      expected: "url"
    }, {
      invalid: "json",
      expected: "data"
    }, {
      invalid: "qs",
      expected: "params"
    }];
    for (let Q of B) {
      if (A[Q.invalid]) {
        let Z = `'${Q.invalid}' is not a valid configuration option. Please use '${Q.expected}' instead. This library is using Axios for requests. Please see https://github.com/axios/axios to learn more about the valid request options.`;
        throw new Error(Z);
      }
    }
  }
}