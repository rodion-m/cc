extractDataPoints(A) {
    return (A.dataPoints || []).filter(Q => typeof Q.value === "number").map(Q => ({
      attributes: this.convertAttributes(Q.attributes),
      value: Q.value,
      timestamp: this.hrTimeToISOString(Q.endTime || Q.startTime || [Date.now() / 1000, 0])
    }));
  }