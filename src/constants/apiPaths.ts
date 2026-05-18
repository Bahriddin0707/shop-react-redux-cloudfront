// Product Service deployed by cloudfront-shop-aws-backend (CDK).
// ApiUrl output from `cdk deploy`:
//   https://49328e39sh.execute-api.us-east-1.amazonaws.com/dev/
const PRODUCT_SERVICE_URL =
  "https://49328e39sh.execute-api.us-east-1.amazonaws.com/dev";

// Import Service (Module 5) deployed by cloudfront-shop-aws-backend (CDK).
// ImportApiUrl output from `cdk deploy ImportServiceStack`:
//   https://rwfejs2isb.execute-api.us-east-1.amazonaws.com/dev/
const IMPORT_SERVICE_URL =
  "https://rwfejs2isb.execute-api.us-east-1.amazonaws.com/dev";

const API_PATHS = {
  product: PRODUCT_SERVICE_URL,
  order: "https://.execute-api.eu-west-1.amazonaws.com/dev",
  import: IMPORT_SERVICE_URL,
  bff: "https://.execute-api.eu-west-1.amazonaws.com/dev",
  cart: "https://.execute-api.eu-west-1.amazonaws.com/dev",
};

export default API_PATHS;
