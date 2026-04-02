module.exports = (req, res, next) => {
  if (req.method !== 'GET' || req.path !== '/users') {
    return next();
  }

  const allowed = new Set([
    '_page',
    '_limit',
    '_sort',
    '_order',
    'q',
    'search',
    'gender',
    'status',
    '_embed',
    '_expand',
    '_start',
    '_end',
    'callback',
    '_',
  ]);

  for (const key of Object.keys(req.query)) {
    if (!allowed.has(key)) {
      delete req.query[key];
    }
  }

  if (req.query.search && !req.query.q) {
    req.query.q = req.query.search;
  }
  delete req.query.search;

  const sortAllowed = new Set([
    'lastName',
    'firstName',
    'middleName',
    'fullName',
    'dateOfBirth',
    'gender',
    'email',
    'phone',
    'address.city',
    'status',
  ]);

  if (req.query._sort) {
    const parts = String(req.query._sort)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const mapped = parts.flatMap((part) => {
      if (part === 'fullName') {
        return ['lastName', 'firstName', 'middleName'];
      }
      if (sortAllowed.has(part)) {
        return [part];
      }
      return ['lastName'];
    });
    req.query._sort = mapped.join(',');
  }

  if (req.query._order) {
    const raw = String(req.query._order).toLowerCase();
    const tokens = raw.split(',').map((s) => s.trim());
    const valid = tokens.map((t) => (t === 'desc' ? 'desc' : 'asc'));
    req.query._order = valid.join(',');
  }

  next();
};
