const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3Client = new S3Client({});
const dynamoClient = new DynamoDBClient({});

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
    const { fileName, fileSize } = JSON.parse(event.body);
    const jobId = require('crypto').randomUUID();
    const s3Key = `uploads/${jobId}/${fileName}`;
    
    const command = new PutObjectCommand({
      Bucket: 'etl-input-112720252343',
      Key: s3Key,
      ContentType: 'application/octet-stream'
    });
    
    const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
    
    await dynamoClient.send(new PutItemCommand({
      TableName: 'etl-jobs-112720252343',
      Item: {
        jobId: { S: jobId },
        fileName: { S: fileName },
        fileSize: { N: fileSize.toString() },
        uploadTimestamp: { S: new Date().toISOString() },
        jobStatus: { S: 'PENDING' },
        inputS3Key: { S: s3Key }
      }
    }));
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ jobId, uploadUrl })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
