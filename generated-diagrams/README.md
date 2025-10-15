# Product Specifications API - AWS Architecture Diagrams

## Overview
This document describes the AWS Architecture Diagrams generated for the Product Specifications API based on the technical design specifications.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
**Purpose**: High-level overview of the three-tier architecture
**Components**:
- **Presentation Layer**: API Gateway for request routing and management
- **Business Logic Layer**: Lambda functions for GET operations
- **Data Access Layer**: MySQL RDS instance for data persistence
- **Security & Monitoring**: IAM roles and CloudWatch logs
- **Network**: VPC with public and private subnets

### 2. Detailed Data Flow (`product-api-detailed-flow.png`)
**Purpose**: Comprehensive view of data flow and AWS services integration
**Key Features**:
- Client applications (Web and Mobile)
- API Gateway with rate limiting and CORS
- Serverless Lambda functions for specific endpoints
- Multi-AZ MySQL RDS with automated backups
- AWS CDK for Infrastructure as Code
- Comprehensive monitoring and security services
- Network architecture with VPC, NAT Gateway, and Internet Gateway

### 3. Database Schema & JSON Structure (`product-api-database-schema.png`)
**Purpose**: Focus on database design and JSON specifications structure
**Highlights**:
- Detailed MySQL table schema with structured and JSON columns
- JSON specification examples for Electronics and Clothing categories
- Performance optimization features (connection pooling, JSON indexing, caching)
- Security measures (input validation, SQL injection prevention, rate limiting)

## Architecture Principles

### Three-Tier Architecture
1. **Presentation Layer**: RESTful API endpoints via API Gateway
2. **Business Logic Layer**: Serverless Lambda functions with Express.js
3. **Data Access Layer**: MySQL RDS with flexible JSON storage

### Key AWS Services Used
- **API Gateway**: Request routing, throttling, CORS management
- **Lambda**: Serverless compute for API endpoints
- **RDS MySQL**: Managed database with Multi-AZ deployment
- **CloudWatch**: Logging and monitoring
- **IAM**: Security roles and permissions
- **Secrets Manager**: Database credential management
- **VPC**: Network isolation and security

### Performance Features
- Connection pooling for database efficiency
- JSON column indexing for fast queries
- Response caching with ElastiCache
- Multi-AZ RDS for high availability

### Security Measures
- Input validation at API layer
- SQL injection prevention through parameterized queries
- Rate limiting to prevent API abuse
- IAM roles with least privilege access
- Secure credential management

## Deployment Strategy
- **Infrastructure as Code**: AWS CDK for consistent deployments
- **Environment Separation**: Development and Production configurations
- **Automated Backups**: RDS automated backup and recovery
- **Monitoring**: Comprehensive logging and metrics collection

## API Endpoints Covered
- `GET /api/v1/products` - Retrieve all products with pagination
- `GET /api/v1/products/{id}` - Retrieve specific product by ID

## Database Design
- **Structured Columns**: id, name, category, brand, timestamps
- **Flexible JSON Column**: specifications for category-specific attributes
- **Indexing Strategy**: Optimized for category and brand queries
- **Sample Data**: Electronics (iPhone) and Clothing (Denim Jacket) examples

These diagrams provide a comprehensive view of the Product Specifications API architecture, demonstrating AWS best practices for serverless applications, database design, and security implementation.
