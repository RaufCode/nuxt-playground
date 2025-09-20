export default defineEventHandler(async (event) => {
  const { name } = getQuery(event);          // query string (?name=...)
  const body = await readBody(event);        // POST body (e.g. { age: 30 })

  return {
    message: 'Hello ' + (name || 'Guest') + ' Your age is ' + (body?.age || 'unknown'),
  };
});
