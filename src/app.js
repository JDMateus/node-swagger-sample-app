import express from 'express';
import swaggerUi from 'swagger-ui-express';
import router from '#routes/index';
import swaggerSpec from '#config/swagger';

export const app = express();

app.use(express.json());

// Swagger UI
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API routes
app.use('/api', router);
