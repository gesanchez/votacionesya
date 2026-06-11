#!/bin/bash
# Create Dead Letter Queue
awslocal sqs create-queue --queue-name votes-dlq

# Get DLQ ARN
DLQ_ARN=$(awslocal sqs get-queue-attributes --queue-url http://localhost:4566/000000000000/votes-dlq --attribute-names QueueArn --query "Attributes.QueueArn" --output text)

# Create Main Queue with Redrive Policy (max 3 attempts)
awslocal sqs create-queue --queue-name votes-queue --attributes '{
  "RedrivePolicy": "{\"deadLetterTargetArn\":\"'"$DLQ_ARN"'\",\"maxReceiveCount\":\"3\"}"
}'

awslocal s3 mb s3://voting-results
awslocal sns create-topic --name vote-events

# Add CORS configuration to S3 bucket
awslocal s3api put-bucket-cors --bucket voting-results --cors-configuration '{
  "CORSRules": [
    {
      "AllowedOrigins": ["*"],
      "AllowedMethods": ["GET", "HEAD"],
      "AllowedHeaders": ["*"],
      "ExposeHeaders": [],
      "MaxAgeSeconds": 3000
    }
  ]
}'
