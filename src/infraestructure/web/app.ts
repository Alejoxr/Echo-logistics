//orientado a objetos
import express, {Request,Response} from "express";
import userRoutes from "../routes/UserRoutes";
import cargasRoutes from "../routes/CargasRoutes";
import documentosRoutes from "../routes/DocumentosRoutes";
import clientesRoutes from "../routes/ClienteRoutes";
import pagosRoutes from "../routes/PagosRoutes"
import transportistaRoutes from "../routes/TransportistaRoutes"
class App{
    private app: express.Application;
    constructor(){
        this.app = express();
        this.middlewares();
        this.routes();
       
    }
    private middlewares() : void{ //para que todas las expresiones a invocar las respuestas sean tipo json
        this.app.use(express.json());

    }
    private routes():void{ // se agrega path adicional
        this.app.use("/api",userRoutes,cargasRoutes,documentosRoutes,clientesRoutes,pagosRoutes,transportistaRoutes);
    }
 
    getApp(){
        return this.app;
    }
}

export default new App().getApp();