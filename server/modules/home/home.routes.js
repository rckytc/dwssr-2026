import express from 'express'

//importar la accion que quiero enrutar 
import renderHome from './home.controller.js';

//creando un enrutador de express
const homeRouter = express.Router();

//enrutando action methods del controlador holme

//GET "/"
homeRouter.get('/',renderHome)

export default homeRouter;