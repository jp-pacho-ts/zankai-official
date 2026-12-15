import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../keystatic.config';

const handler = makeRouteHandler({ config });

/* Behind Railway's proxy request.url holds the internal address, so the GitHub login would return to it.
   Use the public one. GitHub only accepts callback URLs registered in the app, so a faked header gets nowhere. */
const withPublicUrl = (handle: (req: Request) => Promise<Response>) => (req: Request) => {
  const url = new URL(req.url);
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  const proto = req.headers.get('x-forwarded-proto')?.split(',')[0];
  if (host) url.host = host;
  if (host && !host.includes(':')) url.port = '';
  if (proto) url.protocol = proto;
  return handle(new Request(url, req));
};

export const GET = withPublicUrl(handler.GET);
export const POST = withPublicUrl(handler.POST);
