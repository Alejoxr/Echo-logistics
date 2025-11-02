import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { usuarios } from '../entities/UserEntity';
import { documentos } from '../entities/DocumentosEntity';
import { clientes } from '../entities/ClientesEntity';
import { cargas } from '../entities/CargasEntity';
import { pagos } from '../entities/PagosEntity';
import { transportistas } from '../entities/TransportistasEntity';

dotenv.config();
export const AppDataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),// casteo o cambio de tipo de datos, se convierte a numero
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,//no se usa en produccion
    logging: true,
    entities: [usuarios,clientes,cargas,documentos,pagos,transportistas],//carga de entidades

});

// CONEXION A LA BASE DE DATOS
export const connectDB = async()=>{
    try{
        await AppDataSource.initialize();
        console.log('Database connected');

    }catch(error){

        console.error("Error don't connect: "+error);
        process.exit(1);
    }
}