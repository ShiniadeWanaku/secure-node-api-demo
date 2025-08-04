#!/usr/bin/env node

const { generatePersonalToken } = require('../src/utils/jwt');
require('dotenv').config();

// Command line argument parsing
const args = process.argv.slice(2);

function showHelp() {
  console.log(`
🔑 Personal Access Token Generator

Usage:
  npm run create-token -- <userId> <tokenName> [expires]
  npm run create-token -- --user <userId> --name <tokenName> [--expires <duration>]
  node scripts/create-token.js <userId> <tokenName> [expires]
  node scripts/create-token.js --user <userId> --name <tokenName> [--expires <duration>]

Options:
  --user, -u      User ID for the token (required)
  --name, -n      Name/description for the token (required)
  --expires, -e   Token expiration time (default: 30d)
                  Examples: 1h, 7d, 30d, 1y
  --help, -h      Show this help message

Examples:
  npm run create-token -- "user123" "API Access Token"
  npm run create-token -- "admin" "Deployment Token" "1y"
  npm run create-token -- --user "user123" --name "API Access Token"
  npm run create-token -- --user "admin" --name "Deployment Token" --expires "1y"
  npm run create-token -- -u "user456" -n "Mobile App Token" -e "90d"
`);
}

function parseArgs(args) {
  const parsed = {};
  
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === '--help' || arg === '-h') {
      parsed.help = true;
    } else if (arg === '--user' || arg === '-u') {
      parsed.userId = args[++i];
    } else if (arg === '--name' || arg === '-n') {
      parsed.tokenName = args[++i];
    } else if (arg === '--expires' || arg === '-e') {
      parsed.expiresIn = args[++i];
    }
  }
  
  // If no named arguments are provided, try positional arguments
  if (!parsed.userId && !parsed.tokenName && args.length >= 2) {
    parsed.userId = args[0];
    parsed.tokenName = args[1];
    if (args.length >= 3) {
      parsed.expiresIn = args[2];
    }
  }
  
  return parsed;
}

function validateArgs(args) {
  const errors = [];
  
  if (!args.userId) {
    errors.push('User ID is required (--user or -u)');
  }
  
  if (!args.tokenName) {
    errors.push('Token name is required (--name or -n)');
  }
  
  return errors;
}

function main() {
  console.log('🔑 Personal Access Token Generator\n');
  
  // Check if JWT_SECRET is set
  if (!process.env.JWT_SECRET) {
    console.error('❌ Error: JWT_SECRET environment variable is not set');
    console.log('Please check your .env file and ensure JWT_SECRET is configured.');
    process.exit(1);
  }
  
  const parsedArgs = parseArgs(args);
  
  if (parsedArgs.help || args.length === 0) {
    showHelp();
    process.exit(0);
  }
  
  const validationErrors = validateArgs(parsedArgs);
  if (validationErrors.length > 0) {
    console.error('❌ Validation errors:');
    validationErrors.forEach(error => console.error(`   • ${error}`));
    console.log('\nUse --help for usage information.');
    process.exit(1);
  }
  
  try {
    const { userId, tokenName, expiresIn = '30d' } = parsedArgs;
    
    console.log('Generating personal access token...\n');
    
    const tokenInfo = generatePersonalToken(userId, tokenName, expiresIn);
    
    console.log('✅ Token generated successfully!\n');
    console.log('📋 Token Details:');
    console.log(`   User ID:     ${userId}`);
    console.log(`   Token Name:  ${tokenName}`);
    console.log(`   Expires In:  ${expiresIn}`);
    console.log(`   Created At:  ${tokenInfo.payload.createdAt}`);
    console.log('\n🔐 Your Personal Access Token:');
    console.log(`   ${tokenInfo.token}`);
    console.log('\n⚠️  Important Security Notes:');
    console.log('   • Store this token securely - it cannot be retrieved again');
    console.log('   • Do not share this token or commit it to version control');
    console.log('   • Use this token in the Authorization header: Bearer <token>');
    console.log('   • If compromised, generate a new token immediately\n');
    
  } catch (error) {
    console.error('❌ Error generating token:', error.message);
    process.exit(1);
  }
}

main();
