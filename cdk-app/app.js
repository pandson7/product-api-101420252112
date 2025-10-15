#!/usr/bin/env node
const { App } = require('aws-cdk-lib');
const { ProductApiStack } = require('./product-api-stack');

const app = new App();

// Get current timestamp for unique naming
const timestamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
const stackName = `ProductApiStack-${timestamp}`;

new ProductApiStack(app, stackName, {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
  },
  timestamp: timestamp
});

app.synth();
