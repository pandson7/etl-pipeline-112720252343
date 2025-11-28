# Technical Design Document

## Architecture Overview

The ETL pipeline system consists of a React frontend, AWS Lambda backend APIs, AWS Glue for data processing, S3 for file storage, and DynamoDB for metadata management. The architecture follows serverless patterns for scalability and cost optimization.

## System Components

### Frontend Layer
- **Technology**: React.js with local hosting
- **Purpose**: User interface for file upload, job monitoring, and output management
- **Key Features**: File upload component, real-time status updates, JSON viewer, download functionality

### API Layer
- **Technology**: AWS API Gateway + Lambda (Node.js runtime)
- **Purpose**: RESTful APIs for frontend-backend communication
- **Endpoints**:
  - POST /upload - File upload and metadata creation
  - POST /jobs - ETL job triggering
  - GET /jobs/{jobId}/status - Job status retrieval
  - GET /jobs/{jobId}/output - Output file access
  - GET /jobs - List all jobs

### Processing Layer
- **Technology**: AWS Glue
- **Purpose**: ETL job execution and data transformation
- **Functionality**: Parquet to JSON conversion, data validation, error handling

### Storage Layer
- **File Storage**: Amazon S3
  - Input bucket: Raw Parquet files
  - Output bucket: Transformed JSON files
- **Metadata Storage**: Amazon DynamoDB
  - Job metadata, status tracking, file references

## Data Flow Architecture

```
[React Frontend] 
    ↓ (HTTP/REST)
[API Gateway] 
    ↓ (Lambda Invoke)
[Lambda Functions] 
    ↓ (AWS SDK)
[AWS Glue Jobs] ← → [S3 Buckets] ← → [DynamoDB]
```

## Component Interactions

### File Upload Flow
1. User selects Parquet file in React frontend
2. Frontend calls POST /upload API
3. Lambda function uploads file to S3 input bucket
4. Lambda creates metadata record in DynamoDB
5. Frontend receives upload confirmation

### ETL Job Execution Flow
1. User triggers ETL job from frontend
2. Frontend calls POST /jobs API
3. Lambda function starts AWS Glue job
4. Glue job reads Parquet from S3, transforms to JSON
5. Glue job writes JSON output to S3 output bucket
6. Job status updates stored in DynamoDB

### Status Monitoring Flow
1. Frontend polls GET /jobs/{jobId}/status API
2. Lambda queries DynamoDB for current job status
3. Real-time updates displayed in frontend
4. Polling continues until job completion

## Database Schema

### DynamoDB Table: etl-jobs
```
Primary Key: jobId (String)
Attributes:
- fileName (String)
- fileSize (Number)
- uploadTimestamp (String)
- jobStatus (String) // PENDING, RUNNING, COMPLETED, FAILED
- startTime (String)
- endTime (String)
- inputS3Key (String)
- outputS3Key (String)
- errorMessage (String)
```

## AWS Glue Job Design

### Job Configuration
- **Job Type**: Python Shell
- **Runtime**: Python 3.9
- **Worker Type**: Standard
- **Number of Workers**: 2

### Transformation Logic
1. Read Parquet file from S3 input location
2. Convert Parquet data to Pandas DataFrame
3. Transform DataFrame to JSON format
4. Write JSON output to S3 output location
5. Update job status in DynamoDB

## API Specifications

### POST /upload
- **Purpose**: Upload Parquet file and create job metadata
- **Request**: Multipart form data with file
- **Response**: Job ID and upload confirmation

### POST /jobs
- **Purpose**: Trigger ETL job execution
- **Request**: JSON with jobId
- **Response**: Job execution confirmation

### GET /jobs/{jobId}/status
- **Purpose**: Retrieve current job status
- **Response**: Job status and metadata

### GET /jobs/{jobId}/output
- **Purpose**: Access transformed JSON output
- **Response**: Presigned S3 URL or JSON content

## Security Considerations

- API Gateway with CORS configuration for frontend access
- IAM roles with least privilege access for Lambda functions
- S3 bucket policies restricting access to authorized services
- Input validation for all API endpoints

## Error Handling Strategy

- Comprehensive error logging in CloudWatch
- Graceful error responses from API endpoints
- Retry mechanisms for transient failures
- User-friendly error messages in frontend

## Scalability Design

- Serverless architecture auto-scales with demand
- S3 provides unlimited storage capacity
- DynamoDB on-demand pricing scales with usage
- API Gateway handles concurrent requests automatically

## Monitoring and Observability

- CloudWatch logs for all Lambda functions
- CloudWatch metrics for API Gateway and Glue jobs
- DynamoDB metrics for performance monitoring
- Frontend error tracking and user analytics
