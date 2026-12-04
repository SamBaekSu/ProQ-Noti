// These jobs use an admin client. The gateway verifies the JWT signature
// (verify_jwt = true); only service-role callers may start a job.
export function serveInternal(handler: (request: Request) => Promise<Response>) {
  Deno.serve((request) => {
    const authorization = request.headers.get('Authorization') ?? '';
    try {
      const token = /^Bearer (\S+)$/i.exec(authorization)?.[1];
      const payload = token?.split('.')[1];
      if (payload && JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role') {
        return handler(request);
      }
    } catch {
      // Missing or malformed credentials are denied.
    }
    return new Response('Forbidden', { status: 403 });
  });
}
