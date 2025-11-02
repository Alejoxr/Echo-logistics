import { Router } from "express";
import { PagosAdapter } from "../adapter/PagosAdapter";
import { PagosApplicationService } from "../../application/PagosApplicationService";
import { PagosController } from "../controller/PagosController";

const router = Router();

//inicializar capas
const pagosAdapter = new PagosAdapter();
const pagosAppService = new PagosApplicationService(pagosAdapter);
const pagosController = new PagosController(pagosAppService);

// Obtener todos los pagos
router.get("/pagos", async (req, res) => {
    try {
        await pagosController.getAllPagos(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener transportistas", error });
    }
});
// Crear un pagos
router.post("/pagos", async (req, res) => {
    try {
        await pagosController.createPagos(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de pagos", error });
    }
});

// Actualizar un pagos
router.put("/pagos/id/:id", async (req, res) => {
    try {
        await pagosController.updatePagos(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar pagos", error });
    }
});

// Eliminar pagos por ID
router.delete("/pagos/id/:id", async (req, res) => {
    try {
        await pagosController.deletePagos(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar pagos", error });
    }
});

// Buscar un pago por ID

router.get("/pagos/id/:id", async (req, res) => {
    try {
        await pagosController.getPagosById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar pagos por ID", error });
    }
});

router.get("/pagos/estadopago/:estado_pago", async (req, res) => {
    try {
        await pagosController.getPagosByestado_pago(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar pagos por estado", error });
    }
});

export default router;