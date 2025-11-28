# ETL Pipeline Project

A complete AWS-based ETL pipeline solution that processes Parquet files, transforms them to JSON format, and provides a web interface for file management and job monitoring.

## 🏗️ Architecture Overview

This project implements a serverless ETL pipeline using AWS services:

- **Frontend**: React TypeScript application for file upload and job monitoring
- **Backend**: AWS Lambda functions for processing and API endpoints
- **Storage**: S3 buckets for input/output files, DynamoDB for job metadata
- **Processing**: AWS Glue for ETL transformations
- **API**: API Gateway for REST endpoints

## 🚀 Features

- ✅ **File Upload**: Web interface with drag-and-drop Parquet file support
- ✅ **ETL Processing**: Automated Parquet to JSON transformation
- ✅ **Real-time Monitoring**: Live job status updates with auto-refresh
- ✅ **Output Management**: Secure download of processed JSON files
- ✅ **Job History**: Complete metadata storage and retrieval
- ✅ **Error Handling**: Comprehensive error management and logging

## 📁 Project Structure

```
etl-pipeline-112720252343/
├── cdk/                          # AWS CDK infrastructure code
│   ├── lib/                      # CDK stack definitions
│   ├── bin/                      # CDK app entry point
│   └── package.json              # CDK dependencies
├── backend/
│   └── lambda/                   # Lambda function implementations
├── frontend/                     # React TypeScript application
│   ├── src/
│   │   ├── App.tsx              # Main application component
│   │   └── App.css              # Application styling
│   ├── public/                  # Static assets
│   └── package.json             # Frontend dependencies
├── generated-diagrams/          # Architecture diagrams
├── pricing/                     # Cost analysis
├── specs/                       # Technical specifications
├── green_tripdata_2025-01.parquet # Sample test data
├── sample_output.json           # Example transformation output
└── PROJECT_SUMMARY.md           # Detailed project summary
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Custom CSS** for responsive design
- **RESTful API** integration
- **Real-time polling** for status updates

### Backend
- **AWS Lambda** (Node.js 22.x runtime)
- **AWS SDK v3** for service interactions
- **DynamoDB** for metadata storage
- **S3** for file storage
- **API Gateway** for REST endpoints

### Infrastructure
- **AWS CDK** for Infrastructure as Code
- **IAM** roles with least privilege access
- **Auto-scaling** DynamoDB configuration
- **CORS** enabled for browser access

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm
- AWS CLI configured
- AWS CDK installed globally

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd etl-pipeline-112720252343
   ```

2. **Deploy AWS Infrastructure**
   ```bash
   cd cdk
   npm install
   cdk deploy
   ```

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access the Application**
   - Open http://localhost:3000 in your browser
   - Upload Parquet files and monitor ETL jobs

## 📊 Sample Data

The project includes sample NYC taxi trip data (`green_tripdata_2025-01.parquet`) for testing:
- **Size**: 1.18 MB
- **Records**: 48,326 rows
- **Columns**: 21 fields including timestamps, locations, and trip details

## 🔧 Configuration

### Environment Variables
- AWS region and credentials configured via AWS CLI
- S3 bucket names auto-generated with timestamp suffix
- DynamoDB table names follow consistent naming pattern

### API Endpoints
- `POST /upload` - Generate presigned URL for file upload
- `POST /jobs` - Trigger ETL job execution
- `GET /jobs` - Retrieve job status and history
- `GET /download/{jobId}` - Generate download URL for output

## 📈 Monitoring and Logging

- **Real-time Status**: Frontend polls job status every 5 seconds
- **Job States**: PENDING → RUNNING → COMPLETED/FAILED
- **Error Tracking**: Comprehensive error logging in CloudWatch
- **Metadata Storage**: Complete job history in DynamoDB

## 🔒 Security

- **IAM Roles**: Least privilege access for all services
- **Presigned URLs**: Secure file upload/download without exposing credentials
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Input Validation**: File format verification and sanitization

## 💰 Cost Optimization

- **Serverless Architecture**: Pay-per-use Lambda functions
- **Auto-scaling**: DynamoDB scales based on demand
- **S3 Lifecycle**: Configurable retention policies
- **Efficient Processing**: Optimized Glue jobs for cost-effective ETL

## 🧪 Testing

The project has been thoroughly tested with:
- ✅ End-to-end file upload and processing workflow
- ✅ Real-time status monitoring and updates
- ✅ JSON output generation and download
- ✅ Error handling and recovery scenarios
- ✅ Browser compatibility and responsive design

## 📚 Documentation

- **PROJECT_SUMMARY.md**: Comprehensive project overview and implementation details
- **Architecture Diagrams**: Visual representation of system components
- **Pricing Analysis**: Cost breakdown and optimization recommendations
- **Jira Stories**: Development tasks and user stories

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For questions or issues:
1. Check the PROJECT_SUMMARY.md for detailed implementation notes
2. Review CloudWatch logs for error diagnostics
3. Verify AWS service configurations and permissions

---

**Project Status**: ✅ Production Ready  
**Last Updated**: November 2024  
**Version**: 1.0.0
