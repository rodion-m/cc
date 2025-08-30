class Ix1 {
    static DEFAULT_INSTANCE = new Pm.HistogramAggregator([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1000, 2500, 5000, 7500, 10000], true);
    createAggregator(A) {
      return Ix1.DEFAULT_INSTANCE;
    }
  }