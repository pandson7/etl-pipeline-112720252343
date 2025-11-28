const { GlueClient, StartJobRunCommand } = require('@aws-sdk/client-glue');
const { DynamoDBClient, GetItemCommand, ScanCommand } = require('@aws-sdk/client-dynamodb');
const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const glueClient = new GlueClient({});
const dynamoClient = new DynamoDBClient({});
const s3Client = new S3Client({});

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    if (event.httpMethod === 'POST') {
      const { jobId } = JSON.parse(event.body);
      
      const result = await dynamoClient.send(new GetItemCommand({
        TableName: 'etl-jobs-112720252343',
        Key: { jobId: { S: jobId } }
      }));
      
      if (!result.Item) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ error: 'Job not found' })
        };
      }
      
      const inputS3Key = result.Item.inputS3Key.S;
      const outputS3Key = `output/${jobId}/result.json`;
      
      await glueClient.send(new StartJobRunCommand({
        JobName: 'etl-parquet-to-json-112720252343',
        Arguments: {
          '--ETL_JOB_ID': jobId,
          '--INPUT_PATH': 'etl-input-112720252343/' + inputS3Key,
          '--OUTPUT_PATH': 'etl-output-112720252343/' + outputS3Key
        }
      }));
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ message: 'Job started', jobId })
      };
    } else if (event.httpMethod === 'GET') {
      const pathParams = event.pathParameters || {};
      
      if (pathParams.jobId && event.path.includes('/status')) {
        const result = await dynamoClient.send(new GetItemCommand({
          TableName: 'etl-jobs-112720252343',
          Key: { jobId: { S: pathParams.jobId } }
        }));
        
        if (!result.Item) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Job not found' })
          };
        }
        
        const job = {
          jobId: result.Item.jobId.S,
          fileName: result.Item.fileName.S,
          jobStatus: result.Item.jobStatus.S,
          uploadTimestamp: result.Item.uploadTimestamp.S,
          startTime: result.Item.startTime?.S,
          endTime: result.Item.endTime?.S,
          errorMessage: result.Item.errorMessage?.S
        };
        
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(job)
        };
      } else if (pathParams.jobId && event.path.includes('/output')) {
        const result = await dynamoClient.send(new GetItemCommand({
          TableName: 'etl-jobs-112720252343',
          Key: { jobId: { S: pathParams.jobId } }
        }));
        
        if (!result.Item || result.Item.jobStatus.S !== 'COMPLETED') {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Output not available' })
          };
        }
        
        const outputS3Key = result.Item.outputS3Key.S;
        const downloadUrl = await getSignedUrl(s3Client, new GetObjectCommand({
          Bucket: 'etl-output-112720252343',
          Key: outputS3Key
        }), { expiresIn: 3600 });
        
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ downloadUrl })
        };
      } else {
        const result = await dynamoClient.send(new ScanCommand({
          TableName: 'etl-jobs-112720252343'
        }));
        
        const jobs = result.Items.map(item => ({
          jobId: item.jobId.S,
          fileName: item.fileName.S,
          jobStatus: item.jobStatus.S,
          uploadTimestamp: item.uploadTimestamp.S
        }));
        
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(jobs)
        };
      }
    }
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
