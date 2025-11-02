import { Router } from "express";
import { TransportistasAdapter } from "../adapter/TransportistasAdapter";
import { TransportistasControllers } from "../controller/TransportistasControllers";
import { TransportistasApplicationService } from "../../application/TransportistasApplicationService";

const router = Router();

// Inicializar capas
const transportistasAdapter = new TransportistasAdapter();
const transportistasApplicationService = new TransportistasApplicationService(transportistasAdapter);
const transportistasControllers = new TransportistasControllers(transportistasApplicationService);

// Definir rutas con manejo de errores

// Obtener todos los transportistas
router.get("/transportista", async (req, res) => {
    try {
        await transportistasControllers.getAllTransportista(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener transportistas", error });
    }
});

// Crear un transportista
router.post("/transportista", async (req, res) => {
    try {
        await transportistasControllers.createTransportista(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de transportista", error });
    }
});

// Actualizar un transportista
router.put("/transportista/id/:id", async (req, res) => {
    try {
        await transportistasControllers.updateTransportista(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar transportista", error });
    }
});

// Eliminar un transportista por ID
router.delete("/transportista/id/:id", async (req, res) => {
    try {
        await transportistasControllers.deleteTransportista(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar transportista", error });
    }
});

// Buscar un transportista por email
router.get("/transportista/email_transportista/:email_transportista", async (req, res) => {
    try {
        await transportistasControllers.getTransportistaByEmail(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar transportista por email", error });
    }
});

// Buscar un transportista por ID
router.get("/transportista/id/:id", async (req, res) => {
    try {
        await transportistasControllers.getTransportistaById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar transportista por ID", error });
    }
});

// Buscar un transportista por licencia de conducción
router.get("/transportista/licencia_conduccion/:licencia_conduccion", async (req, res) => {
    try {
        await transportistasControllers.getTransportistaByLc(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar transportista por licencia de conducción", error });
    }
});

export default router;
