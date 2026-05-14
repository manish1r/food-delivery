// // import jwt from 'jsonwebtoken';
// // import dotenv from 'dotenv';
// // dotenv.config();

// // export function verifyToken(req, res, next) {
// //   const authHeader = req.headers.authorization;
// //   if (!authHeader) return res.status(401).json({ error: 'No token provided' });

// //   const token = authHeader.split(' ')[1];
// //   jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
// //     if (err) return res.status(403).json({ error: 'Invalid token' });
// //     req.user = user;
// //     next();
// //   });
// // }
// import jwt from 'jsonwebtoken';

// export function verifyToken(req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//     return res.status(401).json({ error: 'Authorization header missing' });
//   }

//   const token = authHeader.split(' ')[1]; // Bearer <token>

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded; // ✅ This is where req.user gets set
//     next();
//   } catch (err) {
//     return res.status(403).json({ error: 'Invalid or expired token' });
//   }
// }
// src/middlewares/auth.middleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export function verifyToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization header missing' });
    }
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ error: 'Invalid authorization format' });
    }
    const token = parts[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || !decoded.id) {
      return res.status(401).json({ error: 'Invalid token payload' });
    }
    // Attach only what's needed
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    console.error('verifyToken error:', err);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}
