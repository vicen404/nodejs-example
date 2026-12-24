// Minimal replacement for connect-flash, which fails on Node 23+ (util.isArray)
module.exports = (req, res, next) => {
  req.flash = (type, message) => {
    const messages = req.session.flash || {};
    if (message !== undefined) {
      messages[type] = (messages[type] || []).concat(message);
      req.session.flash = messages;
      return messages[type].length;
    }
    const pending = messages[type] || [];
    if (pending.length > 0) {
      delete messages[type];
    }
    return pending;
  };
  next();
};
