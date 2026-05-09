export const validate = (schema, target = "body") => (req, _res, next) => {
  const result = schema.safeParse(req[target]);
  if (!result.success) {
    const message = result.error.issues.map((i) => i.message).join(", ");
    const err = new Error(message);
    err.statusCode = 400;
    return next(err);
  }
  req[target] = result.data;
  next();
};
