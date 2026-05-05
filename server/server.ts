import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import routes
import productsRouter from './routes/products';
import newsRouter from './routes/news';
import galleryRouter from './routes/gallery';
import statsRouter from './routes/stats';
import contactRouter from './routes/contact';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/news', newsRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/stats', statsRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'KWT Melati Sorgum API is running',
    timestamp: new Date().toISOString()
  });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`\n🌿 KWT Melati Sorgum API Server`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🔗 API Health Check:  http://localhost:${PORT}/api/health`);
  console.log(`📦 Products API:      http://localhost:${PORT}/api/products`);
  console.log(`📰 News API:          http://localhost:${PORT}/api/news`);
  console.log(`🖼️  Gallery API:       http://localhost:${PORT}/api/gallery`);
  console.log(`📊 Stats API:         http://localhost:${PORT}/api/stats`);
  console.log(`📬 Contact API:       http://localhost:${PORT}/api/contact`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
});

export default app;
