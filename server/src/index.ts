import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import itemsRoutes from './routes/items';

dotenv.config();

const app: Express = express();
const port = process.env['PORT'] || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/items', itemsRoutes);

app.get('/', (_req: Request, res: Response) => {
    res.json({
        message: 'Servidor Express funcionando correctamente',
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        environment: process.env['NODE_ENV'] || 'development'
    });
});

app.use((err: Error, _req: Request, res: Response, _next: Function) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        error: 'Algo salió mal!',
        message: err.message
    });
});

app.use((req: Request, res: Response) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        path: req.originalUrl
    });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
    console.log(`API de búsqueda: http://localhost:${port}/api/items/search?q=query`);
    console.log(`API de detalle: http://localhost:${port}/api/items/:id`);
    console.log(`Entorno: ${process.env['NODE_ENV'] || 'development'}`);
});

export default app;
