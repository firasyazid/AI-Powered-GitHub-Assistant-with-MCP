# MCP GitHub Assistant

## Features
- User registration and login with GitHub token
- JWT authentication for all protected endpoints
- Analyze GitHub issues and get AI-powered summaries
- Review code files in any repo you own

## Getting Started

### 1. Register a User
POST `/api/v1/users/register`
- Body (JSON):
  ```json
  {
    "owner": "YOUR_GITHUB_USERNAME",
    "githubToken": "YOUR_GITHUB_TOKEN"
  }
  ```

### 2. Login to Get a JWT Token
POST `/api/v1/users/login`
- Body (JSON):
  ```json
  {
    "owner": "YOUR_GITHUB_USERNAME",
    "githubToken": "YOUR_GITHUB_TOKEN"
  }
  ```
- Copy the `token` from the response.

### 3. Use Protected Endpoints
Add this header to all requests:
```
Authorization: Bearer <your_jwt_token>
```

#### Analyze Issues
GET `/api/github/REPO_NAME/issues`

#### Review a File
GET `/api/review/REPO_NAME/file?path=PATH_TO_FILE`

- Replace `REPO_NAME` with your repo name
- Replace `PATH_TO_FILE` with the file you want to review (e.g., `README.md`)

## Example with Postman
1. Register or login to get a JWT token.
2. For all protected endpoints, add the `Authorization: Bearer <token>` header.
3. Only specify the repo name and file path in the request.

---

For questions or issues, open an issue in this repo.
