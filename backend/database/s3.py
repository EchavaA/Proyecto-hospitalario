import boto3

# S3 utilities for file upload/download
def upload_file_to_s3(file_path: str, bucket: str, key: str):
    s3 = boto3.client('s3')
    s3.upload_file(file_path, bucket, key)

def download_file_from_s3(bucket: str, key: str, dest_path: str):
    s3 = boto3.client('s3')
    s3.download_file(bucket, key, dest_path)
import boto3

def upload_file_to_s3(file_path: str, bucket: str, key: str):
    s3 = boto3.client('s3')
    s3.upload_file(file_path, bucket, key)

def download_file_from_s3(bucket: str, key: str, dest_path: str):
    s3 = boto3.client('s3')
    s3.download_file(bucket, key, dest_path)
