const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token
 * @param {Object} payload - The payload to encode in the token
 * @param {string} expiresIn - Token expiration time (default: 24h)
 * @returns {string} JWT token
 */
const generateToken = (payload, expiresIn = process.env.JWT_EXPIRES_IN || '24h') => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

/**
 * Verify a JWT token
 * @param {string} token - The token to verify
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

/**
 * Decode a JWT token without verification (useful for getting info from expired tokens)
 * @param {string} token - The token to decode
 * @returns {Object} Decoded token payload
 */
const decodeToken = (token) => {
  return jwt.decode(token);
};

/**
 * Generate a personal access token
 * @param {string} userId - User identifier
 * @param {string} tokenName - Name/description for the token
 * @param {string} expiresIn - Token expiration time
 * @returns {Object} Token info
 */
const generatePersonalToken = (userId, tokenName, expiresIn = '30d') => {
  const payload = {
    userId,
    tokenName,
    type: 'personal_access_token',
    createdAt: new Date().toISOString()
  };
  
  const token = generateToken(payload, expiresIn);
  
  return {
    token,
    payload,
    expiresIn
  };
};

module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
  generatePersonalToken
};
