const { Stack, Duration, RemovalPolicy } = require('aws-cdk-lib');
const { Function, Runtime, Code } = require('aws-cdk-lib/aws-lambda');
const { RestApi, LambdaIntegration, Cors } = require('aws-cdk-lib/aws-apigateway');
const { Role, ServicePrincipal, PolicyStatement, Effect } = require('aws-cdk-lib/aws-iam');
const { Table, AttributeType, BillingMode } = require('aws-cdk-lib/aws-dynamodb');

class ProductApiStack extends Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    const { timestamp } = props;

    // Create DynamoDB table for products (using DynamoDB instead of RDS for simplicity)
    const productsTable = new Table(this, `ProductsTable-${timestamp}`, {
      tableName: `products-${timestamp}`,
      partitionKey: { name: 'id', type: AttributeType.STRING },
      billingMode: BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: RemovalPolicy.DESTROY
    });

    // Create IAM role for Lambda functions
    const lambdaRole = new Role(this, `ProductApiLambdaRole-${timestamp}`, {
      assumedBy: new ServicePrincipal('lambda.amazonaws.com'),
      managedPolicies: [
        { managedPolicyArn: 'arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole' }
      ]
    });

    // Add permissions to access DynamoDB and Bedrock
    lambdaRole.addToPolicy(new PolicyStatement({
      effect: Effect.ALLOW,
      actions: [
        'dynamodb:GetItem',
        'dynamodb:PutItem',
        'dynamodb:Scan',
        'dynamodb:Query',
        'bedrock:InvokeModel'
      ],
      resources: [
        productsTable.tableArn,
        'arn:aws:bedrock:*:*:inference-profile/global.anthropic.claude-sonnet-4-20250514-v1:0',
        'arn:aws:bedrock:*::foundation-model/anthropic.claude-sonnet-4-20250514-v1:0'
      ]
    }));

    // Create Lambda function for API
    const apiFunction = new Function(this, `ProductApiFunction-${timestamp}`, {
      runtime: Runtime.NODEJS_18_X,
      handler: 'lambda-dynamodb.handler',
      code: Code.fromAsset('./src'),
      role: lambdaRole,
      timeout: Duration.seconds(30),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName,
        NODE_ENV: 'production'
      }
    });

    // Create API Gateway
    const api = new RestApi(this, `ProductApi-${timestamp}`, {
      restApiName: `Product Specifications API ${timestamp}`,
      description: 'RESTful API for product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: Cors.ALL_ORIGINS,
        allowMethods: Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key']
      }
    });

    // Create Lambda integration
    const lambdaIntegration = new LambdaIntegration(apiFunction);

    // Create API resources and methods
    const v1 = api.root.addResource('api').addResource('v1');
    const products = v1.addResource('products');
    
    products.addMethod('GET', lambdaIntegration);
    products.addResource('{id}').addMethod('GET', lambdaIntegration);

    // Add health check endpoint
    api.root.addResource('health').addMethod('GET', lambdaIntegration);

    // Output important information
    this.addOutput('ApiUrl', api.url);
    this.addOutput('ProductsTableName', productsTable.tableName);
    this.addOutput('ApiDocumentation', `${api.url}api-docs`);
  }

  addOutput(key, value) {
    new (require('aws-cdk-lib').CfnOutput)(this, key, { value });
  }
}

module.exports = { ProductApiStack };
