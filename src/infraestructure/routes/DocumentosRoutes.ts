import { Router } from "express";
import { DocumentosAdapter } from "../adapter/DocumentosAdapter";
import { DocumentosApplicationService } from "../../application/DocumentosApplicationService";
import { documentoController } from "../controller/DocumentosController";



const router = Router();
//inicializar capas
const documentosAdapter = new DocumentosAdapter();
const documentoService = new DocumentosApplicationService(documentosAdapter);
const documentController = new documentoController(documentoService);
const documentoAppService = new DocumentosApplicationService(documentosAdapter);

//definir rutas con manejo de errores
//traer todos los usuarios
router.get("/documentos", async (req,res)=>{
    await documentController.getAllDocumento(req,res);
});

router.post("/documentos", async (req, res) => {
    try {
        await documentController.createDocumento(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de documentos", error });
    }
});

router.put("/documentos/:id", async (req, res) => {
    try {
        await documentController.updateDocumento(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la actualización de documento", error });
    }
});

router.delete("/documentos/id/:id", async (req, res) => {
    try {
        await documentController.deleteDocumento(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar usuario /delete", error });
    }
});

router.get("/documentos/id/:id", async (req, res) => {
    try {
        await documentController.getDocumentoById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar documento", error });
    }
});
export default router;