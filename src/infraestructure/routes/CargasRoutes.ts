import { Router } from "express";
import { CargasAdapter } from "../adapter/CargasAdapter";
import { CargasApplicationService } from "../../application/CargasApplicationService"
import { CargasController } from "../controller/CargasController"

const router = Router();
const cargasAdapter = new CargasAdapter();
const cargaAppService = new CargasApplicationService(cargasAdapter);
const cargaController =  new CargasController(cargaAppService);


router.post("/cargas", async (req, res) => {
    try {
        await cargaController.createCarga(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la creación de cargas", error });
    }
});
router.get("/cargas/id/:id", async (req,res) =>{
    try {
        await cargaController.getCargaById(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar carga", error });
    }
});

router.get("/cargas",async (req,res)=>{
    await cargaController.getAllCargas(req,res);
});

router.get("/cargas/fechaRango/:fechaInicio/:fechaFin", async (req, res) => {
    try {
        await cargaController.getCargasByFechaRango(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener cargas por rango de fechas", error });
    }
});

router.put("/cargas/:id", async (req, res) => {
    try {
        await cargaController.updateCarga(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error en la actualizacion de usuario", error });
    }
});


router.delete("/cargas/id/:id", async (req, res) => {
    try {
        await cargaController.deleteCarga(req, res);
        } catch (error) {
            res.status(500).json({ message: "Error al buscar usuario", error });
        }
});

router.get("/cargas/estadoDeCarga/:estado_carga",async (req,res) =>{

    try {
         cargaController.getCargasByEstadoCarga(req, res);
        } catch (error) {
            res.status(500).json({ message: "Error al buscar usuario", error });
        }

});


export default router;
