import app from './infraestructure/web/app';
import { ServerBoostrap } from './infraestructure/boostrap/server.boostrap';
import "./infraestructure/config/enviroment-vars";
import {connectDB } from "./infraestructure/config/data_base";
const serverBoostrap = new ServerBoostrap(app);
serverBoostrap.initialize();

//Funcion tipo fleach y uso async -await

/*const start = async()=>{

    try { //manejar errorres 

        const instances =[serverBoostrap.initialize]
        await Promise.all(instances);  //todas las instancias espere a que se ejecuten todas las promesas
        
    } catch (error) {
        console.error(error);
    }

}
start();*/

// funcion autoinvocada
(async()=>{
    try { //manejar errorres 
        
        await connectDB(); //conectar a la base de datos antes de inicializar el servidor
        const instances =[serverBoostrap.initialize]
        await Promise.all(instances);  //todas las instancias espere a que se ejecuten todas las promesas
        
    } catch (error) {
        console.error(error);
        process.exit(1);
    }

})();
 // se ejecuta la funcion inmediatamente*/
