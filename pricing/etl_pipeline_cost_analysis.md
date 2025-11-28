# ETL Pipeline Solution Cost Analysis Estimate Report

## Service Overview

ETL Pipeline Solution is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region pricing
- Moderate usage patterns for ETL operations
- Standard storage class for S3 buckets
- DynamoDB on-demand billing mode
- No reserved capacity or savings plans applied
- CloudWatch logs retention set to default (indefinite)
- No data transfer costs between services in same region

## Limitations and Exclusions

- Data transfer costs between regions
- Reserved Instance or Savings Plans discounts
- Enterprise support costs
- Development and testing environment costs
- Custom monitoring and alerting setup costs
- Data backup and disaster recovery costs beyond basic PITR
- Third-party integration costs
- Network acceleration or CDN costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | 1M requests and 400,000 GB-seconds per month free |
| AWS Lambda | Compute | GB-second (first 6B GB-seconds) | $0.0000166667 | 1M requests and 400,000 GB-seconds per month free |
| AWS Lambda | Compute Tier2 | GB-second (6B-15B GB-seconds) | $0.0000150000 | 1M requests and 400,000 GB-seconds per month free |
| Amazon API Gateway | Requests | million requests (first 333M) | $3.50 | No free tier for API Gateway |
| Amazon API Gateway | Requests Tier2 | million requests (333M-1B) | $2.80 | No free tier for API Gateway |
| Amazon API Gateway | Requests Tier3 | million requests (1B-20B) | $2.38 | No free tier for API Gateway |
| AWS Glue | Etl Standard | DPU-Hour | $0.44 | No free tier for AWS Glue |
| AWS Glue | Etl Flex | DPU-Hour (Flex jobs) | $0.29 | No free tier for AWS Glue |
| AWS Glue | Catalog Storage | 100,000 objects/month | $1.00 | No free tier for AWS Glue |
| AWS Glue | Catalog Requests | 1,000,000 requests | $1.00 | No free tier for AWS Glue |
| Amazon S3 | Standard Storage | GB/month (first 50TB) | $0.023 | 5GB Standard storage, 20,000 GET requests, 2,000 PUT requests for 12 months |
| Amazon S3 | Put Requests | 1,000 requests | $0.005 | 5GB Standard storage, 20,000 GET requests, 2,000 PUT requests for 12 months |
| Amazon S3 | Get Requests | 1,000 requests | $0.0004 | 5GB Standard storage, 20,000 GET requests, 2,000 PUT requests for 12 months |
| Amazon DynamoDB | Storage | GB/month (beyond 25GB free) | $0.25 | 25GB storage, 25 RCUs, 25 WCUs per month |
| Amazon DynamoDB | Read Requests | million read request read requests | $0.125 | 25GB storage, 25 RCUs, 25 WCUs per month |
| Amazon DynamoDB | Write Requests | million write request write requests | $0.625 | 25GB storage, 25 RCUs, 25 WCUs per month |
| Amazon CloudWatch | Log Ingestion | GB ingested | $0.50 | 5GB log ingestion, 5GB log storage, 3 dashboards, 10 metrics |
| Amazon CloudWatch | Log Storage | GB/month | $0.03 | 5GB log ingestion, 5GB log storage, 3 dashboards, 10 metrics |
| Amazon CloudWatch | Custom Metrics | metric/month | $0.30 | 5GB log ingestion, 5GB log storage, 3 dashboards, 10 metrics |
| Amazon CloudWatch | Dashboard | dashboard/month | $3.00 | 5GB log ingestion, 5GB log storage, 3 dashboards, 10 metrics |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | API functions for file upload, job management, and status monitoring (Low Usage: 50,000 requests/month, 512MB memory, 2s avg duration, Medium Usage: 200,000 requests/month, 512MB memory, 3s avg duration, High Usage: 500,000 requests/month, 1GB memory, 4s avg duration) | Low: $0.01 requests + $0.85 compute = $0.86/month (within free tier). Medium: $0.04 requests + $5.00 compute = $5.04/month. High: $0.10 requests + $13.33 compute = $13.43/month | $2.50 - $15.00/month |
| Amazon API Gateway | REST API endpoints for frontend-backend communication (Low Usage: 50,000 API calls/month, Medium Usage: 200,000 API calls/month, High Usage: 500,000 API calls/month) | Low: $3.50/1M × 0.05M = $0.175/month. Medium: $3.50/1M × 0.2M = $0.70/month. High: $3.50/1M × 0.5M = $1.75/month | $1.75 - $17.50/month |
| AWS Glue | ETL jobs for Parquet to JSON transformation (Low Usage: 20 DPU-hours/month (2 DPUs × 10 hours), 1,000 catalog objects, Medium Usage: 80 DPU-hours/month (2 DPUs × 40 hours), 5,000 catalog objects, High Usage: 200 DPU-hours/month (4 DPUs × 50 hours), 10,000 catalog objects) | Low: $0.44 × 20 DPU-hours + $0.01 catalog = $8.81/month. Medium: $0.44 × 80 + $0.05 = $35.25/month. High: $0.44 × 200 + $0.10 = $88.10/month | $8.80 - $88.00/month |
| Amazon S3 | Storage for input Parquet files and output JSON files (Low Usage: 100GB storage, 5,000 PUT requests, 10,000 GET requests/month, Medium Usage: 500GB storage, 20,000 PUT requests, 50,000 GET requests/month, High Usage: 1TB storage, 50,000 PUT requests, 100,000 GET requests/month) | Low: $0.023 × 100GB + $0.025 PUT + $0.004 GET = $2.329/month. Medium: $0.023 × 500 + $0.10 + $0.02 = $11.62/month. High: $0.023 × 1000 + $0.25 + $0.04 = $23.29/month | $2.30 - $23.00/month |
| Amazon DynamoDB | Metadata storage for job tracking and status management (Low Usage: 1GB storage, 100,000 reads, 50,000 writes/month, Medium Usage: 5GB storage, 500,000 reads, 200,000 writes/month, High Usage: 10GB storage, 1M reads, 500,000 writes/month) | Low: $0 storage (free tier) + $0.0125 reads + $0.03125 writes = $0.044/month (within free tier). Medium: $0 storage + $0.0625 + $0.125 = $0.1875/month. High: $0 storage + $0.125 + $0.3125 = $0.4375/month | $1.25 - $12.50/month |
| Amazon CloudWatch | Logging and monitoring for all services (Low Usage: 2GB logs/month, 1 dashboard, 5 custom metrics, Medium Usage: 10GB logs/month, 2 dashboards, 15 custom metrics, High Usage: 25GB logs/month, 3 dashboards, 30 custom metrics) | Low: $0 ingestion (free tier) + $0 storage + $0 dashboard + $0 metrics = $0/month (within free tier). Medium: $5.00 ingestion + $0.30 storage + $3.00 dashboard + $1.50 metrics = $9.80/month. High: $12.50 ingestion + $0.75 storage + $6.00 dashboards + $6.00 metrics = $25.25/month | $2.00 - $20.00/month |
| **Total** | **All services** | **Sum of all calculations** | **$18.60/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: 1M requests and 400,000 GB-seconds per month free
- **Amazon API Gateway**: No free tier for API Gateway
- **AWS Glue**: No free tier for AWS Glue
- **Amazon S3**: 5GB Standard storage, 20,000 GET requests, 2,000 PUT requests for 12 months
- **Amazon DynamoDB**: 25GB storage, 25 RCUs, 25 WCUs per month
- **Amazon CloudWatch**: 5GB log ingestion, 5GB log storage, 3 dashboards, 10 metrics

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | $1/month | $2/month | $5/month |
| Amazon API Gateway | $0/month | $1/month | $3/month |
| AWS Glue | $4/month | $8/month | $17/month |
| Amazon S3 | $1/month | $2/month | $4/month |
| Amazon DynamoDB | $0/month | $1/month | $2/month |
| Amazon CloudWatch | $1/month | $2/month | $4/month |

### Key Cost Factors

- **AWS Lambda**: API functions for file upload, job management, and status monitoring
- **Amazon API Gateway**: REST API endpoints for frontend-backend communication
- **AWS Glue**: ETL jobs for Parquet to JSON transformation
- **Amazon S3**: Storage for input Parquet files and output JSON files
- **Amazon DynamoDB**: Metadata storage for job tracking and status management
- **Amazon CloudWatch**: Logging and monitoring for all services

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| AWS Lambda | $2.50 |
| Amazon API Gateway | $1.75 |
| AWS Glue | $8.80 |
| Amazon S3 | $2.30 |
| Amazon DynamoDB | $1.25 |
| Amazon CloudWatch | $2.00 |
| **Total Monthly Cost** | **$18** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $18/mo | $18/mo | $18/mo | $18/mo |
| Moderate | $18/mo | $20/mo | $23/mo | $31/mo |
| Rapid | $18/mo | $22/mo | $29/mo | $53/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- Reserved Instance or Savings Plans discounts
- Enterprise support costs
- Development and testing environment costs
- Custom monitoring and alerting setup costs
- Data backup and disaster recovery costs beyond basic PITR
- Third-party integration costs
- Network acceleration or CDN costs

### Recommendations

#### Immediate Actions

- Use AWS Glue Flex jobs instead of standard jobs for 34% cost savings ($0.29 vs $0.44 per DPU-hour)
- Implement S3 Intelligent-Tiering for automatic cost optimization of stored files
- Configure DynamoDB on-demand billing to avoid paying for unused provisioned capacity
- Set up CloudWatch log retention policies to control log storage costs
- Use S3 lifecycle policies to transition older files to cheaper storage classes



## Cost Optimization Recommendations

### Immediate Actions

- Use AWS Glue Flex jobs instead of standard jobs for 34% cost savings ($0.29 vs $0.44 per DPU-hour)
- Implement S3 Intelligent-Tiering for automatic cost optimization of stored files
- Configure DynamoDB on-demand billing to avoid paying for unused provisioned capacity

### Best Practices

- Regularly review costs with AWS Cost Explorer
- Consider reserved capacity for predictable workloads
- Implement automated scaling based on demand

## Conclusion

By following the recommendations in this report, you can optimize your ETL Pipeline Solution costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
