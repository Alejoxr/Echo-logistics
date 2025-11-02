import { Router } from "express";
import { UserAdapter } from "../adapter/UserAdapter";
import { UserApplicationService } from "../../application/UserApplicationService";
import { UserController } from "../controller/UserController";
import { authenticateToken } from "../../middlewares/AuthMiddleware"
import {  Request, Response } from "express";;




const router = Router();
//inicializar capas
const userAdapter = new UserAdapter();
const userAppService = new UserApplicationService(userAdapter);
const userController = new UserController(userAppService);


//definir rutas con manejo de errores
//traer todos los usuarios

router.get("/user", (req: Request, res: Response,) => {
    res.json({ success: true, message: "Bienvenido, usuario autenticado", user: (req as any).user });
});


router.get("/users", async (req,res)=>{
    await userController.getAllUsers(req,res);
});
router.post("/users", async (req, res) => {
    try {
        await userController.createUser(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de usuario", error });
    }
});
router.put("/users/:id", async (req, res) => {
    try {
        await userController.updateUser(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la actualizacion de usuario", error });
    }
});
router.delete("/users/id/:id", async (req, res) => {
    try {
        await userController.deleteUser(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario", error });
    }
});
router.get("/users/email/:email_user", async (req, res) => {
    try {
        await userController.getUserByEmail(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario", error });
    }
});

router.get("/users/id/:id", async (req, res) => {
    try {
        await userController.getUserById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario", error });
    }
});
export default router;