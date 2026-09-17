import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const secret = process.env.JWT_SECRET;
      
      if (!secret) {
        console.error('[Security Warning] JWT_SECRET is not defined in environment variables.');
        return res.status(500).json({ success: false, message: 'Server configuration error' });
      }

      const decoded = jwt.verify(token, secret, { algorithms: ['HS256'] });

      // Ensure valid administrative identity
      if (decoded && decoded.email && decoded.role === 'admin') {
        req.user = {
          id: decoded.id || 'admin-id',
          email: decoded.email,
          role: decoded.role,
        };
        return next();
      }

      return res.status(403).json({ success: false, message: 'Access forbidden: Insufficient administrative privileges' });
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Authentication session expired. Please log in again.' });
      }
      return res.status(401).json({ success: false, message: 'Invalid or forged authorization token.' });
    }
  }

  return res.status(401).json({ success: false, message: 'Authentication required. No authorization token provided.' });
};
