# Secure Node.js API Template

A minimal, production-ready Node.js API template with JWT authentication, CORS, and security best practices.

## Features

- 🔒 **JWT Authentication** - Secure token-based authentication
- 🌐 **CORS Support** - Cross-Origin Resource Sharing configured
- 🛡️ **Security Headers** - Helmet.js for security headers
- ⚡ **Rate Limiting** - Protection against brute force attacks
- 🔑 **Personal Access Tokens** - CLI tool for generating tokens
- 📝 **Error Handling** - Comprehensive error handling middleware
- 🚀 **Production Ready** - Environment-based configuration

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment

Copy the example environment file and configure it:

```bash
copy .env.example .env
```

Edit the `.env` file with your configuration:

```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
API_VERSION=v1
```

### 3. Start the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication Routes

#### Register a New User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/v1/auth/me
Authorization: Bearer <your_jwt_token>
```

#### Refresh Token
```http
POST /api/v1/auth/refresh
Authorization: Bearer <your_jwt_token>
```

### Protected Routes

All protected routes require the `Authorization: Bearer <token>` header.

#### Get User Profile
```http
GET /api/v1/protected/profile
Authorization: Bearer <your_jwt_token>
```

#### Get Protected Data
```http
GET /api/v1/protected/data
Authorization: Bearer <your_jwt_token>
```

#### Perform Protected Action
```http
POST /api/v1/protected/action
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "action": "update_profile",
  "payload": {
    "name": "New Name"
  }
}
```

#### Admin Only (Demo)
```http
GET /api/v1/protected/admin
Authorization: Bearer <admin_token>
```

### Health Check
```http
GET /health
```

## Creating Personal Access Tokens

Use the built-in CLI tool to generate personal access tokens:

### Basic Usage
```bash
npm run create-token -- --user "user123" --name "API Access Token"
```

### With Custom Expiration
```bash
npm run create-token -- --user "admin" --name "Deployment Token" --expires "1y"
```

### Short Form
```bash
npm run create-token -- -u "user456" -n "Mobile App Token" -e "90d"
```

### Help
```bash
npm run create-token -- --help
```

#### Expiration Examples
- `1h` - 1 hour
- `7d` - 7 days
- `30d` - 30 days (default)
- `1y` - 1 year

## Default Credentials

For testing purposes, there's a default admin user:
- **Username:** `admin`
- **Password:** `password123`

## Security Features

### Headers
- **Helmet.js** - Sets various HTTP headers for security
- **CORS** - Configurable cross-origin requests
- **Content Security Policy** - XSS protection

### Rate Limiting
- **100 requests per 15 minutes** per IP address
- Configurable limits in `src/server.js`

### JWT Security
- Configurable expiration times
- Secure token verification
- Token refresh capability

### Input Validation
- JSON payload size limits (10MB)
- Required field validation
- Error sanitization

## Project Structure

```
secure-node-api-demo/
├── src/
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── errorHandler.js      # Error handling middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── protected.js         # Protected routes
│   ├── utils/
│   │   └── jwt.js               # JWT utility functions
│   └── server.js                # Main server file
├── scripts/
│   └── create-token.js          # CLI tool for creating tokens
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Server port | `3000` |
| `JWT_SECRET` | Secret key for JWT signing | Required |
| `JWT_EXPIRES_IN` | Default token expiration | `24h` |
| `API_VERSION` | API version prefix | `v1` |

## Development

### Start in Development Mode
```bash
npm run dev
```

This uses `nodemon` for automatic server restart on file changes.

### Testing the API

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Register a new user:**
   ```bash
   curl -X POST http://localhost:3000/api/v1/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
   ```

3. **Login and get token:**
   ```bash
   curl -X POST http://localhost:3000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","password":"password123"}'
   ```

4. **Access protected route:**
   ```bash
   curl -X GET http://localhost:3000/api/v1/protected/profile \
     -H "Authorization: Bearer YOUR_TOKEN_HERE"
   ```

## Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Use a strong, unique `JWT_SECRET`
3. Configure allowed CORS origins
4. Set up HTTPS
5. Configure reverse proxy (nginx/Apache)

### Security Checklist
- [ ] Change default JWT secret
- [ ] Configure production CORS origins
- [ ] Set up HTTPS/TLS
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Use environment-specific secrets
- [ ] Enable database encryption (if using database)

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For issues and questions:
- Check the documentation
- Review existing issues
- Create a new issue with detailed information
