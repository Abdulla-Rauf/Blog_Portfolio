import { ContactMessage } from '../models/ContactMessage.js';
import { getDBStatus } from '../config/db.js';

// Sanitize string by stripping potential HTML tags to prevent stored XSS
const sanitizeInput = (str) => {
  return typeof str === 'string' ? str.replace(/<[^>]*>?/gm, '').trim() : '';
};

// In-Memory Rate Limiter as an immediate layer
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of rateLimitMap.entries()) {
    if (now - data.startTime > RATE_LIMIT_WINDOW_MS) {
      rateLimitMap.delete(ip);
    }
  }
}, 5 * 60 * 1000);

export const submitContact = async (req, res) => {
  try {
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

    // 1. Rate Limiting Check
    const now = Date.now();
    const clientRateData = rateLimitMap.get(clientIp);

    if (clientRateData) {
      if (now - clientRateData.startTime < RATE_LIMIT_WINDOW_MS) {
        if (clientRateData.count >= MAX_REQUESTS_PER_WINDOW) {
          return res.status(429).json({
            success: false,
            message: 'Too many messages sent from this IP. Please wait a few minutes or email directly.',
          });
        }
        clientRateData.count += 1;
      } else {
        rateLimitMap.set(clientIp, { count: 1, startTime: now });
      }
    } else {
      rateLimitMap.set(clientIp, { count: 1, startTime: now });
    }

    // 2. Honeypot Spam Check (bots populate hidden fields)
    if (req.body.honeypot || req.body._gotcha || req.body.website) {
      console.warn(`[SPAM BLOCKED] Bot trap triggered by IP: ${clientIp}`);
      return res.status(200).json({
        success: true,
        message: 'Thanks! Your message has been received.',
      });
    }

    const { name, email, subject, message } = req.body;

    // 3. Validation & Sanitization
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid name (at least 2 characters).',
      });
    }
    if (name.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Name exceeds maximum length of 100 characters.',
      });
    }

    if (!email || typeof email !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please provide an email address.',
      });
    }
    if (email.length > 120) {
      return res.status(400).json({
        success: false,
        message: 'Email exceeds maximum length of 120 characters.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a subject line (at least 2 characters).',
      });
    }
    if (subject.length > 150) {
      return res.status(400).json({
        success: false,
        message: 'Subject exceeds maximum length of 150 characters.',
      });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message (at least 5 characters).',
      });
    }
    if (message.length > 3000) {
      return res.status(400).json({
        success: false,
        message: 'Message exceeds maximum length of 3,000 characters.',
      });
    }

    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedSubject = sanitizeInput(subject);
    const sanitizedMessage = sanitizeInput(message);

    // 4. Save to MongoDB
    const dbStatus = getDBStatus();
    let savedMessage = null;

    if (dbStatus.connected) {
      savedMessage = await ContactMessage.create({
        name: sanitizedName,
        email: sanitizedEmail,
        subject: sanitizedSubject,
        message: sanitizedMessage,
        createdAt: new Date(),
      });
      console.log(`[Contact] New inquiry saved to MongoDB Atlas: ${savedMessage._id} from ${sanitizedName}`);
    } else {
      console.log(
        `[Contact In-Memory] Message from ${sanitizedName} <${sanitizedEmail}>: "${sanitizedSubject}"`
      );
    }

    // 5. Response
    return res.status(201).json({
      success: true,
      message: 'Thanks! Your message has been received.',
      id: savedMessage ? savedMessage._id : `INQ-${Date.now().toString().slice(-6)}`,
    });
  } catch (error) {
    console.error('[Contact Controller Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your message. Please try again or email directly.',
    });
  }
};

export default { submitContact };
