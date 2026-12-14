import http from 'node:http';

import { createAppModule } from './app.module';
import { env } from './config/env';

const DEFAULT_HOST = '0.0.0.0';
const SHUTDOWN_TIMEOUT_MS = 10_000;

function resolveHost(): string {
  const configuredHost = process.env.HOST?.trim();
  return configuredHost !== undefined && configuredHost.length > 0
    ? configuredHost
    : DEFAULT_HOST;
}

function registerGracefulShutdown(server: http.Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;

    console.log(`[server] Received ${signal}; closing HTTP server`);

    const forcedShutdown = setTimeout(() => {
      console.error(
        `[server] Graceful shutdown exceeded ${SHUTDOWN_TIMEOUT_MS} ms; forcing exit`,
      );
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedShutdown.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedShutdown);

      if (error !== undefined) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed');
      process.exitCode = 0;
    });

    // Cierra conexiones keep-alive inactivas para no esperar innecesariamente.
    server.closeIdleConnections?.();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

/**
 * Punto de entrada de la API.
 *
 * La construccion del modulo solo crea objetos en memoria: no espera una
 * conexion a DynamoDB ni falla si el servicio no esta disponible. Por eso el
 * servidor puede escuchar y responder /health antes de que exista cualquier
 * llamada real de persistencia.
 */
export function bootstrap(): http.Server {
  const { app } = createAppModule();
  const server = http.createServer(app);
  const host = resolveHost();
  const port = env.port;

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`[server] Port ${port} is already in use`);
    } else if (error.code === 'EACCES') {
      console.error(`[server] Port ${port} requires elevated privileges`);
    } else {
      console.error(`[server] HTTP server error: ${error.message}`);
    }
    process.exitCode = 1;
  });

  registerGracefulShutdown(server);

  server.listen(port, host, () => {
    const printableHost = host === DEFAULT_HOST ? 'localhost' : host;
    console.log(
      `[server] Orders API listening on http://${printableHost}:${port} (${env.nodeEnv})`,
    );
  });

  return server;
}

export const server = bootstrap();