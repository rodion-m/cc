UVB => {
  Object.defineProperty(UVB, "__esModule", {
    value: true
  });
  UVB.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR = UVB.DEFAULT_AGGREGATION_SELECTOR = undefined;
  var U15 = d_1();
  var E15 = LG1();
  var $15 = A => {
    return {
      type: E15.AggregationType.DEFAULT
    };
  };
  UVB.DEFAULT_AGGREGATION_SELECTOR = $15;
  var w15 = A => U15.AggregationTemporality.CUMULATIVE;
  UVB.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR = w15;
}