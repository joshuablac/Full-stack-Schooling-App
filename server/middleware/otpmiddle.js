const jwt = require('jsonwebtoken');
const authOtp = (req, res, next) => {
  const { token } = req.cookies; // Corrected

  // Check if token is missing
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized, please login to continue',
    });
  }
  if (!token) {
  // return 401 or proceed depending on logic
  return res.status(401).json({ success: false, message: 'Missing token cookie' });
}

// ... v

  try {
    // Verify token
    console.log('>>>>' + token)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('>>>> decoded is', + '   '+ decoded);
console.log(`the decoded id is  ${decoded.id}`)
    if (decoded.id) {
      req.userid = decoded.id;
console.log(req.userid)
      next(); // ✅ Only call next() if everything is okay
    } else {
      return res.status(403).json({
        success: false,
        message: 'Not authorized. Please login again.',
      });
    }
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Token invalid or expired: ' + err.message,
    });
  }
};

module.exports = authOtp;
