# React-shop-cloudfront

This is frontend starter project for nodejs-aws mentoring program. It uses the following technologies:

- [Vite](https://vitejs.dev/) as a project bundler
- [React](https://beta.reactjs.org/) as a frontend framework
- [React-router-dom](https://reactrouterdotcom.fly.dev/) as a routing library
- [MUI](https://mui.com/) as a UI framework
- [React-query](https://react-query-v3.tanstack.com/) as a data fetching library
- [Formik](https://formik.org/) as a form library
- [Yup](https://github.com/jquense/yup) as a validation schema
- [Serverless](https://serverless.com/) as a serverless framework
- [Vitest](https://vitest.dev/) as a test runner
- [MSW](https://mswjs.io/) as an API mocking library
- [Eslint](https://eslint.org/) as a code linting tool
- [Prettier](https://prettier.io/) as a code formatting tool
- [TypeScript](https://www.typescriptlang.org/) as a type checking tool

## Available Scripts

### `start`

Starts the project in dev mode with mocked API on local environment.

### `build`

Builds the project for production in `dist` folder.

### `preview`

Starts the project in production mode on local environment.

### `test`, `test:ui`, `test:coverage`

Runs tests in console, in browser or with coverage.

### `lint`, `prettier`

Runs linting and formatting for all files in `src` folder.

### `client:deploy`, `client:deploy:nc`

Deploy the project build from `dist` folder to configured in `serverless.yml` AWS S3 bucket with or without confirmation.

### `client:build:deploy`, `client:build:deploy:nc`

Combination of `build` and `client:deploy` commands with or without confirmation.

### `cloudfront:setup`

Deploy configured in `serverless.yml` stack via CloudFormation.

### `cloudfront:domainInfo`

Display cloudfront domain information in console.

### `cloudfront:invalidateCache`

Invalidate cloudfront cache.

### `cloudfront:build:deploy`, `cloudfront:build:deploy:nc`

Combination of `client:build:deploy` and `cloudfront:invalidateCache` commands with or without confirmation.

### `cloudfront:update:build:deploy`, `cloudfront:update:build:deploy:nc`

Combination of `cloudfront:setup` and `cloudfront:build:deploy` commands with or without confirmation.

### `serverless:remove`

Remove an entire stack configured in `serverless.yml` via CloudFormation.

---

## AWS CDK Deployment (Task 2.2)

The frontend is deployed to AWS using the AWS CDK app located in [`infra/`](./infra). It provisions:

- A **private** Amazon S3 bucket (all public access blocked) used to host the built static assets.
- An **Amazon CloudFront** distribution that serves the bucket via **Origin Access Control (OAC)** over HTTPS, with SPA-friendly 403/404 → `/index.html` rewrites.
- A `BucketDeployment` step that uploads `dist/` and automatically invalidates `'/*'` on every deploy.
- CloudFormation `Outputs` for the CloudFront URL, distribution ID, and bucket name.

### Prerequisites

- Node.js 20+
- AWS CLI configured (`aws configure`) with credentials that can deploy CloudFormation, S3, and CloudFront resources.
- AWS CDK Toolkit: `npm install -g aws-cdk`
- One-time bootstrap of the target account/region:

  ```bash
  npm run cdk:install
  npm run cdk:bootstrap
  ```

### Deploy / update the app

```bash
# Build the React app, copy dist → infra/resources/build, then `cdk deploy`
npm run cdk:deploy

# Build + deploy + explicit CloudFront invalidation (handy for cache-busting hotfixes)
npm run cdk:build:deploy

# Manual CloudFront invalidation only (reads the distribution ID from the CFN stack outputs)
npm run cdk:invalidate
```

> `BucketDeployment` already issues an invalidation on every `cdk deploy`. `cdk:invalidate` is provided as an explicit, standalone script as required by Task 2.2.

### Tear everything down

```bash
npm run cdk:destroy
```

The bucket is configured with `RemovalPolicy.DESTROY` and `autoDeleteObjects: true`, so all hosted objects and the bucket itself are removed together with the CloudFront distribution.

### Deployed URLs (Task 2.3)

- **CloudFront (live site):** https://<TODO-fill-after-deploy>.cloudfront.net
- **S3 website endpoint (should return `403 Access Denied` — bucket is private and only reachable via CloudFront/OAC):** http://<TODO-bucket-name>.s3-website-<aws-region>.amazonaws.com

> Replace the placeholders above with the values printed by `cdk deploy` (`CloudFrontURL`, `BucketName`) before opening the pull request.
