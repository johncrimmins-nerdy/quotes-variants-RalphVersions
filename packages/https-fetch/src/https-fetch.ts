import { RequestOptions, request } from 'https';

export class HttpsFetchError extends Error {
  constructor(message: string, public statusCode: number) {
    super(message);
  }
}

function buildRequestOptions(
  url: string,
  options: Omit<Omit<RequestOptions, 'path'>, 'hostname'>,
  body: any
): RequestOptions {
  const uri = new URL(url);

  return {
    ...options,
    hostname: uri.hostname,
    path: uri.pathname + uri.search,
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': body ? Buffer.byteLength(JSON.stringify(body)) : 0,
      ...(options.headers || {}),
    },
  };
}

function buildRequestCallback<T>(resolve: (value: T) => void, reject: (reason: any) => void) {
  return (res) => {
    let chunks = [];
    if (process.env.DEBUG === '1') console.debug('<---', res.statusCode);

    res.on('data', (chunk) => chunks.push(chunk));

    res.on('end', () => {
      const buffer = Buffer.concat(chunks).toString();
      if (process.env.DEBUG === '1') console.debug('<---', buffer);

      try {
        const data = JSON.parse(buffer);

        if (data.error) {
          reject(new HttpsFetchError(data.error, res.statusCode));
          return;
        }

        resolve(data);
      } catch (err) {
        reject(new HttpsFetchError(buffer, res.statusCode));
      }
    });
  };
}

/**
 * A simple wrapper around the low-level https library to make it behave like fetch.
 * This is the preferred way to make server-side fetch calls, as it has better support
 * with NewRelic for logging external calls.
 */
export default function httpsFetch<T = {}>(
  url: string,
  options: Omit<Omit<RequestOptions, 'path'>, 'hostname'>,
  body?: any
) {
  if (process.env.DEBUG === '1') console.debug('--->', `${options.method || 'GET'} ${url}`);
  if (body && process.env.DEBUG === '1') console.debug('--->', body);

  return new Promise<T>((resolve, reject) => {
    const req = request(
      buildRequestOptions(url, options, body),
      buildRequestCallback<T>(resolve, reject)
    );

    req.on('error', (error) => {
      if (process.env.DEBUG === '1') console.debug('<---', error);
      reject(error);
    });

    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}
