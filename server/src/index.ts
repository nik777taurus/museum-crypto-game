import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import YAML from 'yamljs';
import swaggerUi from 'swagger-ui-express';
import apiRoutes from './routes/api';

const app = express();
const PORT = process.env.PORT || 5000;

// ===== Создаём папку для БД =====
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== API =====
app.use('/api', apiRoutes);

// ===== Swagger UI =====
try {
  const openapiPath = path.join(__dirname, '../docs/openapi.yaml');
  const swaggerDocument = YAML.load(openapiPath);

  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
      customSiteTitle: 'Museum Crypto Game API',
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
      },
    })
  );

  // Отдельно отдаём JSON-спецификацию (для интеграций)
  app.get('/api-docs.json', (req, res) => {
    res.json(swaggerDocument);
  });

  console.log(
    `Swagger UI: http://localhost:${PORT}/api-docs`
  );
} catch (err) {
  console.warn(
    '[swagger] Не удалось загрузить openapi.yaml:',
    (err as Error).message
  );
  console.warn(
    '[swagger] Проверьте, что файл существует: server/docs/openapi.yaml'
  );
}

// ===== Админка =====
const adminDir = path.join(__dirname, 'admin');
app.use('/admin', express.static(adminDir));

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'museum-admin-2026';

app.get('/admin', (req, res) => {
  const token = req.query.token;
  if (token !== ADMIN_TOKEN) {
    return res.status(401).send('Unauthorized. Provide ?token=...');
  }
  res.sendFile(path.join(adminDir, 'index.html'));
});

// ===== Health-check =====
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(
    `Admin panel: http://localhost:${PORT}/admin?token=${ADMIN_TOKEN}`
  );
});