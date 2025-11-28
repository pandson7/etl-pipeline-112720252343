# ETL Pipeline Architecture Diagrams

This directory contains AWS architecture diagrams for the ETL Pipeline project that transforms Parquet files to JSON format using serverless AWS services.

## Generated Diagrams

### 1. etl-pipeline-highlevel.png
**High-Level Architecture Overview**
- Shows the overall system architecture with main AWS services
- Demonstrates the serverless approach using Lambda, API Gateway, Glue, S3, and DynamoDB
- Illustrates the separation between frontend (React) and backend (AWS services)

### 2. etl-pipeline-architecture.png
**Detailed Architecture Diagram**
- Comprehensive view of all system components and their interactions
- Shows individual Lambda functions for different API endpoints
- Displays S3 buckets for input (Parquet) and output (JSON) files
- Includes DynamoDB for job metadata storage
- Shows CloudWatch for monitoring and logging

### 3. etl-pipeline-dataflow.png
**Data Flow Process Diagram**
- Step-by-step visualization of the ETL process
- Three main phases: File Upload, Job Execution, and Status Monitoring
- Shows the sequence of operations from user interaction to final output
- Demonstrates how data flows through the system components

## Architecture Components

### Frontend Layer
- **React Application**: Local web interface for file upload and job monitoring
- **User Interface**: File upload, status tracking, and output download functionality

### API Layer
- **API Gateway**: RESTful API endpoints for frontend-backend communication
- **Lambda Functions**: Serverless compute for API request handling
  - Upload API: Handles file uploads and metadata creation
  - Jobs API: Triggers ETL job execution
  - Status API: Provides job status information
  - Output API: Manages access to processed files

### Processing Layer
- **AWS Glue**: Serverless ETL service for data transformation
- **ETL Job**: Converts Parquet files to JSON format
- **Data Validation**: Ensures data integrity during transformation

### Storage Layer
- **S3 Input Bucket**: Stores raw Parquet files
- **S3 Output Bucket**: Stores transformed JSON files
- **DynamoDB**: Maintains job metadata and status information

### Monitoring Layer
- **CloudWatch**: Centralized logging and monitoring
- **Metrics**: Performance and operational metrics
- **Logs**: Application and service logs for troubleshooting

## Key Features

1. **Serverless Architecture**: Auto-scaling, pay-per-use model
2. **Event-Driven Processing**: Triggered by API calls and file uploads
3. **Real-Time Monitoring**: Status updates and progress tracking
4. **Error Handling**: Comprehensive error management and logging
5. **Security**: IAM roles and policies for secure access control

## Data Flow Process

1. **File Upload**: User uploads Parquet file through React frontend
2. **Metadata Creation**: System creates job record in DynamoDB
3. **ETL Trigger**: User initiates ETL job processing
4. **Data Transformation**: Glue job converts Parquet to JSON
5. **Status Updates**: Job progress tracked in DynamoDB
6. **Output Access**: Processed JSON files available for download

## Technology Stack

- **Frontend**: React.js (local hosting)
- **API**: AWS API Gateway + Lambda (Node.js)
- **Processing**: AWS Glue (Python)
- **Storage**: Amazon S3, DynamoDB
- **Monitoring**: CloudWatch
- **Security**: IAM roles and policies

Generated on: 2025-11-27
Project: ETL Pipeline
Architecture: Serverless AWS
