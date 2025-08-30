T52 => {
  Object.defineProperty(T52, "__esModule", {
    value: true
  });
  T52.ruleSet = undefined;
  var U52 = "required";
  var L4 = "type";
  var t5 = "fn";
  var e5 = "argv";
  var nk = "ref";
  var I52 = false;
  var V50 = true;
  var ik = "booleanEquals";
  var mJ = "stringEquals";
  var E52 = "sigv4";
  var $52 = "sts";
  var w52 = "us-east-1";
  var KZ = "endpoint";
  var W52 = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var DL = "tree";
  var ps = "error";
  var H50 = "getAttr";
  var J52 = {
    [U52]: false,
    [L4]: "String"
  };
  var K50 = {
    [U52]: true,
    default: false,
    [L4]: "Boolean"
  };
  var q52 = {
    [nk]: "Endpoint"
  };
  var X52 = {
    [t5]: "isSet",
    [e5]: [{
      [nk]: "Region"
    }]
  };
  var dJ = {
    [nk]: "Region"
  };
  var F52 = {
    [t5]: "aws.partition",
    [e5]: [dJ],
    assign: "PartitionResult"
  };
  var N52 = {
    [nk]: "UseFIPS"
  };
  var L52 = {
    [nk]: "UseDualStack"
  };
  var eX = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: E52,
        signingName: $52,
        signingRegion: w52
      }]
    },
    headers: {}
  };
  var Sz = {};
  var V52 = {
    conditions: [{
      [t5]: mJ,
      [e5]: [dJ, "aws-global"]
    }],
    [KZ]: eX,
    [L4]: KZ
  };
  var M52 = {
    [t5]: ik,
    [e5]: [N52, true]
  };
  var O52 = {
    [t5]: ik,
    [e5]: [L52, true]
  };
  var K52 = {
    [t5]: H50,
    [e5]: [{
      [nk]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var R52 = {
    [nk]: "PartitionResult"
  };
  var H52 = {
    [t5]: ik,
    [e5]: [true, {
      [t5]: H50,
      [e5]: [R52, "supportsDualStack"]
    }]
  };
  var z52 = [{
    [t5]: "isSet",
    [e5]: [q52]
  }];
  var D52 = [M52];
  var C52 = [O52];
  var dU4 = {
    version: "1.0",
    parameters: {
      Region: J52,
      UseDualStack: K50,
      UseFIPS: K50,
      Endpoint: J52,
      UseGlobalEndpoint: K50
    },
    rules: [{
      conditions: [{
        [t5]: ik,
        [e5]: [{
          [nk]: "UseGlobalEndpoint"
        }, V50]
      }, {
        [t5]: "not",
        [e5]: z52
      }, X52, F52, {
        [t5]: ik,
        [e5]: [N52, I52]
      }, {
        [t5]: ik,
        [e5]: [L52, I52]
      }],
      rules: [{
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "ap-northeast-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "ap-south-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "ap-southeast-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "ap-southeast-2"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, V52, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "ca-central-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "eu-central-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "eu-north-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "eu-west-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "eu-west-2"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "eu-west-3"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "sa-east-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, w52]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "us-east-2"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "us-west-1"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        conditions: [{
          [t5]: mJ,
          [e5]: [dJ, "us-west-2"]
        }],
        endpoint: eX,
        [L4]: KZ
      }, {
        endpoint: {
          url: W52,
          properties: {
            authSchemes: [{
              name: E52,
              signingName: $52,
              signingRegion: "{Region}"
            }]
          },
          headers: Sz
        },
        [L4]: KZ
      }],
      [L4]: DL
    }, {
      conditions: z52,
      rules: [{
        conditions: D52,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [L4]: ps
      }, {
        conditions: C52,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [L4]: ps
      }, {
        endpoint: {
          url: q52,
          properties: Sz,
          headers: Sz
        },
        [L4]: KZ
      }],
      [L4]: DL
    }, {
      conditions: [X52],
      rules: [{
        conditions: [F52],
        rules: [{
          conditions: [M52, O52],
          rules: [{
            conditions: [{
              [t5]: ik,
              [e5]: [V50, K52]
            }, H52],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Sz,
                headers: Sz
              },
              [L4]: KZ
            }],
            [L4]: DL
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [L4]: ps
          }],
          [L4]: DL
        }, {
          conditions: D52,
          rules: [{
            conditions: [{
              [t5]: ik,
              [e5]: [K52, V50]
            }],
            rules: [{
              conditions: [{
                [t5]: mJ,
                [e5]: [{
                  [t5]: H50,
                  [e5]: [R52, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: Sz,
                headers: Sz
              },
              [L4]: KZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: Sz,
                headers: Sz
              },
              [L4]: KZ
            }],
            [L4]: DL
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [L4]: ps
          }],
          [L4]: DL
        }, {
          conditions: C52,
          rules: [{
            conditions: [H52],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Sz,
                headers: Sz
              },
              [L4]: KZ
            }],
            [L4]: DL
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [L4]: ps
          }],
          [L4]: DL
        }, V52, {
          endpoint: {
            url: W52,
            properties: Sz,
            headers: Sz
          },
          [L4]: KZ
        }],
        [L4]: DL
      }],
      [L4]: DL
    }, {
      error: "Invalid Configuration: Missing Region",
      [L4]: ps
    }]
  };
  T52.ruleSet = dU4;
}