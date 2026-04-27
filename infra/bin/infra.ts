#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { DeployWebAppStack } from "../lib/deploy-web-app-stack";

const app = new cdk.App();

new DeployWebAppStack(app, "DeployWebAppStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  description:
    "Static hosting for the MyShop! React frontend (S3 + CloudFront with OAC).",
});
