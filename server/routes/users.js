<<<<<<< HEAD
// const express = require('express');
import express from 'express';

const router = express.Router();

/* GET users listing. */
router.get('/', (req, res, _next) => {
  res.send('<h1 style="color:red">LISTA DE USUARIOS NO DESEADOS</h1>');
});

// module.exports = router;
export default router;
=======
import usersRouter from "../modules/users/users.routes.js";
export default usersRouter;
>>>>>>> d603a98 (✨ feat: implement home and users modules with routing and service layers)
