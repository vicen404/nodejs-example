const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

// Rejects state-changing requests that a browser sends from another site.
// Browsers set these headers themselves and pages cannot forge them.
const isCrossOrigin = req => {
  const site = req.get('Sec-Fetch-Site');
  if (site) {
    return site !== 'same-origin' && site !== 'none';
  }
  const origin = req.get('Origin');
  if (!origin) {
    return false;
  }
  return !URL.canParse(origin) || new URL(origin).host !== req.get('Host');
};

module.exports = (req, res, next) => {
  if (!SAFE_METHODS.includes(req.method) && isCrossOrigin(req)) {
    return res.status(403).send('Forbidden');
  }
  next();
};
