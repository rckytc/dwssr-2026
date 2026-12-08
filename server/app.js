import createError from 'http-errors';
import express from 'express';
import path, { dirname } from 'node:path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import createDebug from 'debug';

import { fileURLToPath } from 'node:url';

import hbs from 'hbs';
import { addRoutes } from './routes/index.js';
import { registerViteHelpers } from './lib/vite.js';

const debug = createDebug('dwssr-2026:server:');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// CONFIGURACION DE MOTOR DE VISTAS (HANDLEBARS) Y VISTAS PARCIALES
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
app.set('view options', { layout: 'layouts/main' });
hbs.registerPartials(path.join(__dirname, 'views/partials'));

// registro helper de vite
registerViteHelpers(hbs);

debug('🔨 creando backend');

// CONFIGURACION DE MIDDLEWARES
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// archivos estaticos para produccion
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

// CONFIGURACION DE ARCHIVOS ESTATICOS (PUBLIC)
debug('🔨 creando servidor de archivos estaticos');
app.use(express.static(path.join(__dirname, '..', 'public')));

// CONFIGURACION DE RUTAS (REGISTRAMOS)
debug('🔨 registrando rutas');
addRoutes(app);

// CAPTURA DE ERRORES 404 Y ENVIO AL MANEJADOR DE ERRORES
app.use((req, res, next) => {
  next(createError(404));
});

// error handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

export default app;