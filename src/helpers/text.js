// Form fields may be missing or arrive as arrays; only accept strings
module.exports = value => (typeof value === 'string' ? value : '');
