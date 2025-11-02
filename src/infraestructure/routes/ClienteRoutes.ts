
import { Router } from "express";
import { ClientesAdapter } from "../adapter/ClientesAdapter";
import { ClientApplicationService  } from "../../application/ClientesApplicationService";
import { ClientesController } from "../controller/ClientesController";

const router = Router();
//Inicializar capas

const clientAdapter = new ClientesAdapter();
const clientAppService = new ClientApplicationService(clientAdapter);
const clientController = new ClientesController(clientAppService);
//Definir rutas con manejo de errores

router.get("/clientes", async (req, res) => {
    await clientController.getAllClients(req, res);   
});

router.post("/clientes", async (req, res) => {
    try {
        await clientController.createClient(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de usuario", error });
    }
});

router.put("/clientes/:id", async (req, res) => {
    try {
        await clientController.updateClient(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar usuario", error });
    }
});

router.delete("/clientes/id/:id", async (req, res) => {
    try {
        await clientController.deleteClient(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar usuario", error });
    }
});

router.get("/clientes/email/:email", async (req, res) => {
    try {
        await clientController.getClientByEmail(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario", error });
    }
});

router.get("/clientes/id/:id", async (req, res) => {
    try {
        await clientController.getClientById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario", error });
    }
});
export default router;