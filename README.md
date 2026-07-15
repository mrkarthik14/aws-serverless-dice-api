# 🎲 Dice Roll API (AWS Serverless)

A simple **serverless REST API** built with **AWS Lambda**, **Amazon API Gateway**, and **AWS SAM**. This API simulates rolling a dice with a configurable number of sides.

> 🚀 Built as a beginner AWS Serverless project using Infrastructure as Code (IaC).

---

## 📌 Features

- 🎲 Roll a dice with any number of sides (2–100)
- ⚡ Serverless architecture (No servers to manage)
- 🌐 REST API using API Gateway
- ☁️ AWS Lambda backend
- 🛠 Infrastructure defined using AWS SAM
- 🔒 Input validation with proper error handling
- 🧪 Local testing with Docker & SAM CLI

---

## 🏗 Architecture

```text
          Client
             │
             ▼
      Amazon API Gateway
             │
             ▼
        AWS Lambda
             │
             ▼
      JavaScript Handler
             │
             ▼
      JSON Response
```

---

## 📂 Project Structure

```text
dice-roll-api/
│
├── lambda/
│   └── index.mjs
│
├── template.yaml
│
├── samconfig.toml
│
└── README.md
```

---

## 🛠 Technologies Used

- AWS Lambda
- Amazon API Gateway
- AWS SAM CLI
- AWS CloudFormation
- Amazon S3
- Node.js 24
- JavaScript (ES Modules)
- Docker (Local Testing)

---

## ⚙️ Prerequisites

Install the following tools before running the project.

- Node.js (v24 or later)
- AWS CLI
- AWS SAM CLI
- Docker Desktop (Optional for local testing)
- AWS Account

Verify installation:

```bash
node --version
aws --version
sam --version
docker --version
```

---

## 🚀 Installation

Clone the repository.

```bash
git clone https://github.com/mrkarthik14/aws-serverless-dice-api.git
```

Go inside the project.

```bash
cd dice-roll-api
```

---

## 🏗 Build

```bash
sam build
```

---

## 🧪 Test Locally

```bash
sam local invoke
```

Example response

```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/json"
  },
  "body": "{\"sides\":6,\"roll\":4}"
}
```

---

## ☁ Deploy

First deployment:

```bash
sam deploy --guided
```

Future deployments:

```bash
sam build
sam deploy
```

---

## 🌐 API Endpoint

### Roll Default Dice

```http
GET /roll
```

Example

```
GET /roll
```

Response

```json
{
  "sides": 6,
  "roll": 3
}
```

---

### Roll Custom Dice

```http
GET /roll?sides=20
```

Example

```
GET /roll?sides=20
```

Response

```json
{
  "sides": 20,
  "roll": 17
}
```

---

### Invalid Input

```http
GET /roll?sides=101
```

Response

```json
{
  "error": "Sides must be between 2 and 100."
}
```

---

## 📄 Lambda Function

The Lambda function:

- Reads query parameters
- Validates the number of sides
- Generates a random dice roll
- Returns JSON response

---

## 📸 Sample Response

```json
{
  "sides": 6,
  "roll": 1
}
```

---

## ☁ AWS Resources Created

This project automatically provisions:

- AWS Lambda Function
- Amazon API Gateway
- IAM Role
- CloudFormation Stack
- Amazon S3 Deployment Bucket

---

## 💰 Cost

This project is designed to stay within the **AWS Free Tier**.

Typical monthly cost:

- AWS Lambda → Free Tier
- API Gateway → Free Tier
- Amazon S3 → Negligible

---

## 🧹 Cleanup

Delete all AWS resources:

```bash
sam delete
```

---

## 📈 Future Improvements

- Roll multiple dice
- Roll with advantage/disadvantage
- Roll history using DynamoDB
- Authentication using Amazon Cognito
- CloudWatch logging
- Unit tests
- CI/CD using GitHub Actions

---

## 👨‍💻 Author

**Charan Karthik Nayakanti**

- GitHub:https://github.com/mrkarthik14
- LinkedIn: https://www.linkedin.com/in/charankarthiknayakanti/
- Portfolio: https://charan-karthik-nayakanti-14.netlify.app

---

## ⭐ If you found this project useful

Please consider giving it a **Star ⭐** on GitHub.

It helps others discover the project and supports my learning journey in AWS Cloud and Serverless Development.
