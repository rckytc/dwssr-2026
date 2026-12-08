import createError from "http-errors";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import createDebug from "debug";
import hbs from "hbs";
import { addRoutes } from "./routes/index.js";
import { registerViteHelpers } from "./lib/vite.js";

const debug = createDebug("dwssr-2026:server:");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");
app.set('view options', { layout: 'layouts/main' });
registerViteHelpers(hbs);

debug("🔨 creando backend");

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "..", "dist")));
}

debug("🔨 creando servidor de archivos estaticos");
app.use(express.static(path.join(__dirname, "..", "public")));

debug("🔨 registrando rutas");
addRoutes(app);

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, _next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

export default app;