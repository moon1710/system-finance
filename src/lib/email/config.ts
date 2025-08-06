// Email configuration
export const EMAIL_CONFIG = {
  // Email service provider
  provider: process.env.EMAIL_PROVIDER || 'sendgrid',
  
  // SendGrid configuration
  sendgrid: {
    apiKey: process.env.SENDGRID_API_KEY || '',
    from: process.env.EMAIL_FROM || 'noreply@example.com',
    fromName: process.env.EMAIL_FROM_NAME || 'Backstage Música'
  },
  
  // SMTP configuration (for nodemailer)
  smtp: {
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: (() => {
      const port = parseInt(process.env.EMAIL_PORT || '587', 10);
      return isNaN(port) ? 587 : port;
    })(),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER || '',
      pass: process.env.EMAIL_PASSWORD || ''
    }
  },
  
  // General email settings
  defaults: {
    from: process.env.EMAIL_FROM || 'noreply@example.com',
    fromName: process.env.EMAIL_FROM_NAME || 'System Finance',
    replyTo: process.env.EMAIL_REPLY_TO || process.env.EMAIL_FROM || 'noreply@example.com'
  },
  
  // Template settings
  templates: {
    path: './templates',
    engine: 'handlebars'
  },
  
  // Email rate limiting
  rateLimit: {
    maxPerHour: (() => {
      const val = parseInt(process.env.EMAIL_RATE_LIMIT_PER_HOUR || '100', 10);
      return isNaN(val) ? 100 : val;
    })(),
    maxPerDay: (() => {
      const val = parseInt(process.env.EMAIL_RATE_LIMIT_PER_DAY || '1000', 10);
      return isNaN(val) ? 1000 : val;
    })()
  },
  
  // Debug settings
  debug: process.env.NODE_ENV === 'development',
  testMode: process.env.EMAIL_TEST_MODE === 'true',

  // Base URL for links in emails
  baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
}