import * as joi from 'joi';
import 'dotenv/config';
// cargar variables de entorno desde un archivo .env, se valida con joi y se exporta como un objeto tipado

//ReturnEnviromentVars /type define un tipo de variable que la app usara, se pude hacer un tipo de dato o una interfaz class

export type  ReturnEnviromentVars ={
    PORT: number;
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_NAME: string;
    

} 
// ValidationEnviromentVars estructura que se alamacena el resulado de la validacion de las variables de entorno  para validar las variables de entorno
type ValidationEnviromentVars={
    error:joi.ValidationError| undefined,
    value:ReturnEnviromentVars
}
// define un esquema de validacion con joi donde el puerto deber ser un numero y es requerido
function validateEnviromentVars(vars:NodeJS.ProcessEnv):ValidationEnviromentVars{
    const envSchema=joi.object({
        PORT:joi.number().required(), //el puerto tiene que tener un valor y tiene que ser un numero
        DB_HOST:joi.string().required(),
        DB_PORT:joi.number().default(3306),
        DB_USER:joi.string().required(),
        DB_PASSWORD:joi.string().allow('').optional(),
        DB_NAME: joi.string().required()
        

    }).unknown(true);//no permite que otras variables que no esten definidas en el esquema
    const {error,value}=envSchema.validate(vars);
    return {error,value};// error por si una validadcion falla

}// carga de validadcione de variables de entorno

const loadEnvVars = (): ReturnEnviromentVars => {
    const result=validateEnviromentVars(process.env);
    if(result.error){
        throw new Error(result.error.message);
    }
    const value = result.value;
    return {
        PORT:value.PORT,
        DB_HOST:value.DB_HOST,
        DB_PORT:value.DB_PORT,
        DB_USER:value.DB_USER,
        DB_PASSWORD:value.DB_PASSWORD,
        DB_NAME:value.DB_NAME
    }
}
const envs = loadEnvVars();
export default envs;