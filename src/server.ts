import { buildApp } from './app';

async function start() {
    const app = buildApp();
    await app.ready();
    const cfg = (app as any).config as { PORT: string };
    const port = Number(cfg.PORT) || 3000;
    try {
        await app.listen({ port, host: '0.0.0.0' });
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();
