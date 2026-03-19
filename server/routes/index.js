<<<<<<< HEAD
<<<<<<< HEAD
import express from 'express';
import logger from '../lib/winston.js'

const indexRouter = express.Router();

let counter = 0;
const numbers = [];

/* GET home page */
indexRouter.get('/', (req, res, _next) => {
  counter += 1;
  numbers.push(counter);
  res.render('index', {
    title: 'Oscar David',
    counter,
    numbers
  });
});

// RUTAS para prueba de logs
// Acceder a GET / test-logs
indexRouter.get("/test-logs", (req,res)=>{
  logger.error("Esto es un mensaje de ERROR - algo falló");
  logger.warn("Esto es un mensaje de WARN - algo podría estar mal");
  logger.info("Esto es un mensaje de INFO - operación exitosa");
  logger.http("Esto es un mensaje de HTTP - petición recibida");
  logger.debug("Esto es un mensaje de DEBUG - detalle de depuración");

  res.json({
    message: "Logs de prueba generados. Revisa la consola y los archivos en /logs",
    files: [
      "logs/app-YYYY-MM-DD.log -> DailyRotateFile (info+warn+error en JSON)",
      "logs/app-readable.log -> Formato legible (info+warn+error)",
      "logs/error.log        -> Solo errores",
    ]
   })
  })

  // Rutas de prueba para exceptions y redections
  if(process.env.NODE_ENV !== "production"){

    // Ruta de prueba de excepciones
    indexRouter.get('/test-exception', (req,res)=>{
      res.json({message: 'Excepcion lanzada. Revisa logs/exceptions.log'})
      setTimeout(()=>{
        throw new Error('Excepcion de prueba no capturada')
      },100)
    })

    // Prueba de una rejection
    indexRouter.get('/test-rejection', (req,res)=>{
      res.json({
        message: 'Promesa rechazada, revisa archivo  logs/rejections.log',
      });
      // Promesa rechazada sin catch
      Promise.reject(new Error('Promesa rechazada de prueba sin catch'));
    });
  }

// module.exports = router; 
export default indexRouter;
=======

=======
>>>>>>> ccf451c (✨ feat: update routing to include logsRouter and replace indexRouter with homeRouter)
import homeRouter from "../modules/home/home.routes.js";
import diagnosticsRouter from "../modules/diagnostics/diagnostics.routes.js";
import usersRouter from "../modules/users/users.routes.js";

const domainRoutes = [
  { basePath: "/", router: homeRouter },
  { basePath: "/users", router: usersRouter },
  {
    basePath: "/",
    router: diagnosticsRouter,
    enabled: process.env.NODE_ENV !== "production",
  },
];

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> d603a98 (✨ feat: implement home and users modules with routing and service layers)
=======
  if (process.env.NODE_ENV !== "production") {
    app.use("/", diagnosticsRouter);
  }
}
>>>>>>> 16a2b43 (✨ FEAT: refactor routing by consolidating route handlers into addRoutes function and remove usersRouter)
=======
export function addRoutes(app) {
  for (const { basePath, router, enabled = true } of domainRoutes) {
    if (!enabled) continue;
    app.use(basePath, router);
  }
}
>>>>>>> cbf48c0 (✨ feat: refactor routing to consolidate route handlers into domainRoutes array)
=======
function validateRouteConfig(config, index) {
  const { basePath, router, enabled } = config;

  if (typeof basePath !== "string" || basePath.length === 0) {
    throw new TypeError(`domainRoutes[${index}].basePath debe ser un string no vacío`);
  }

  if (typeof router !== "function") {
    throw new TypeError(`domainRoutes[${index}].router debe ser un router/middleware de Express`);
  }

  if (enabled !== undefined && typeof enabled !== "boolean") {
    throw new TypeError(`domainRoutes[${index}].enabled debe ser boolean cuando se define`);
  }
}

export function addRoutes(app) {
  for (const [index, route] of domainRoutes.entries()) {
    validateRouteConfig(route, index);

    const { basePath, router, enabled = true } = route;
    if (!enabled) continue;

    app.use(basePath, router);
  }
}
>>>>>>> 5b2e1a0 (✨ FEAT: enhance route validation by moving logic into validateRouteConfig function)
