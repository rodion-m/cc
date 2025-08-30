_92 => {
  Object.defineProperty(_92, "__esModule", {
    value: true
  });
  _92.ruleSet = undefined;
  var S92 = "required";
  var aC = "fn";
  var sC = "argv";
  var gs = "ref";
  var $92 = true;
  var w92 = "isSet";
  var X51 = "booleanEquals";
  var bs = "error";
  var hs = "endpoint";
  var CT = "tree";
  var i60 = "PartitionResult";
  var n60 = "getAttr";
  var q92 = {
    [S92]: false,
    type: "String"
  };
  var N92 = {
    [S92]: true,
    default: false,
    type: "Boolean"
  };
  var L92 = {
    [gs]: "Endpoint"
  };
  var j92 = {
    [aC]: X51,
    [sC]: [{
      [gs]: "UseFIPS"
    }, true]
  };
  var y92 = {
    [aC]: X51,
    [sC]: [{
      [gs]: "UseDualStack"
    }, true]
  };
  var nC = {};
  var M92 = {
    [aC]: n60,
    [sC]: [{
      [gs]: i60
    }, "supportsFIPS"]
  };
  var k92 = {
    [gs]: i60
  };
  var O92 = {
    [aC]: X51,
    [sC]: [true, {
      [aC]: n60,
      [sC]: [k92, "supportsDualStack"]
    }]
  };
  var R92 = [j92];
  var T92 = [y92];
  var P92 = [{
    [gs]: "Region"
  }];
  var yz4 = {
    version: "1.0",
    parameters: {
      Region: q92,
      UseDualStack: N92,
      UseFIPS: N92,
      Endpoint: q92
    },
    rules: [{
      conditions: [{
        [aC]: w92,
        [sC]: [L92]
      }],
      rules: [{
        conditions: R92,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: bs
      }, {
        conditions: T92,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: bs
      }, {
        endpoint: {
          url: L92,
          properties: nC,
          headers: nC
        },
        type: hs
      }],
      type: CT
    }, {
      conditions: [{
        [aC]: w92,
        [sC]: P92
      }],
      rules: [{
        conditions: [{
          [aC]: "aws.partition",
          [sC]: P92,
          assign: i60
        }],
        rules: [{
          conditions: [j92, y92],
          rules: [{
            conditions: [{
              [aC]: X51,
              [sC]: [$92, M92]
            }, O92],
            rules: [{
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: nC,
                headers: nC
              },
              type: hs
            }],
            type: CT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: bs
          }],
          type: CT
        }, {
          conditions: R92,
          rules: [{
            conditions: [{
              [aC]: X51,
              [sC]: [M92, $92]
            }],
            rules: [{
              conditions: [{
                [aC]: "stringEquals",
                [sC]: [{
                  [aC]: n60,
                  [sC]: [k92, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://portal.sso.{Region}.amazonaws.com",
                properties: nC,
                headers: nC
              },
              type: hs
            }, {
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: nC,
                headers: nC
              },
              type: hs
            }],
            type: CT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: bs
          }],
          type: CT
        }, {
          conditions: T92,
          rules: [{
            conditions: [O92],
            rules: [{
              endpoint: {
                url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: nC,
                headers: nC
              },
              type: hs
            }],
            type: CT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: bs
          }],
          type: CT
        }, {
          endpoint: {
            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
            properties: nC,
            headers: nC
          },
          type: hs
        }],
        type: CT
      }],
      type: CT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: bs
    }]
  };
  _92.ruleSet = yz4;
}