//nos comunicamos con el servicio de dominip
import { UserApplicationService } from "../../application/UserApplicationService";
import { Request, Response } from "express"; //permite hacer mas optima las peticiones
import { UserInterface } from "../../domain/UserInterface";



export class UserController{
    private app: UserApplicationService;
    constructor(application: UserApplicationService){
        this.app = application;
    }

    async createUser(req: Request, res: Response) {
        try {
            // destructuring
            const {nombre_user,email_user, rol_user,contra_user,id_doc,estatus_user} =req.body;
            // validacion con expressiones regulares
            if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)*$/.test(nombre_user.trim()))
              return res
            .status(400)
            .json({ 
              error: "Error en el nombre solo debe contener letras"
            });
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email_user))
                return res 
                .status(400)
                .json({
                    error: "Error en el correo electrónico"
                });
                if(!/^(admin|coordinador)?$/i.test(rol_user.trim()))
                  return res 
                .status(400)
                .json({
                  error: "Debe ser Admin o Coordinador"
                });
                // se podria poner el trim?
            if(!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(contra_user)) 
              return res 
            .status(400)
            .json({
              error: "Error en el contraseña, al menos debe tener 6 caracteres, una letra y un número"
                });
              if(!/^\d{6}$/.test(id_doc)) 
                return res 
              .status(400)
              .json({
                  error: "Error numero de identificacion debe ser de 6 digitos"
                    });
                    const existingUser = await this.app.getUserByEmail(email_user);
                    if (existingUser) {
                    return res.status(400).json({ error: "El correo ya está registrado" });
                    }
                     // CREAR USUARIO
                    const user: Omit<UserInterface, "id"> = {nombre_user, email_user, rol_user,contra_user,id_doc,estatus_user};
                    const userId = await this.app.createUser(user);
                    return res
                    .status(201)
                    .json({message: "Usuario creado con éxito", userId});
          }catch (error) {
            if(error instanceof Error) {
              return res.status(500)
              .json({
                error: "Error interno en el Servidor",
                details: error.message
              })
            }
            return res.status(500).json({error: "Error interno del servidor"});
          }
        }
        async getUserById(req: Request, res: Response) { 
          try {
            const id = parseInt(req.params.id); // casteo para que el dato se vuelva entero
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const user = await this.app.getUserById(id);
            if (!user)
              return res.status(404).json({ error: "Usuario no encontrado" });
            return res.status(200).json(user);
          } catch (error) {
            if (error instanceof Error) {
              return res
              .status(500)
              .json({
                error: "Error interno del servidor",
                details: error.message,
              });
            }
            return res.status(500).json({ error: "Error interno del servidor" });
          }
        }
        async getUserByEmail(req: Request, res: Response) : Promise<Response>{
          try {
            
            const { email_user } = req.params;
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email_user))
              throw new Error("Correo electrónico no válido.");
            const user = await this.app.getUserByEmail(email_user);
            if (!user) {
              return res.status(404).json({ message: "Usuario no encontrado" });
              }
              return res.status(200).json(user);
            } catch (error) {
              if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
              }
              return res.status(500).json({ error: "Error interno del servidor" });
            }
          }
    
          async getAllUsers(req: Request, res: Response): Promise<Response> {
            try {
                const users = await this.app.getAllUsers();
                return res.status(200).json(users);
            } catch (error) {
                return res.status(500).json({ message: "Error al obtener usuarios", error });
            }
        }

        
    
        async updateUser(req: Request, res: Response) {
            try {
              const id = parseInt(req.params.id);
              if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
        
              const { nombre_user,email_user, rol_user,contra_user,id_doc,estatus_user } = req.body;

              const existingUser = await this.app.getUserById(id);
              if (!existingUser) {
                return res.status(404).json({ error: "Usuario no encontrado" });
               
              }
        
              // Validaciones antes de actualizar
              if (nombre_user && !/^[a-zA-Z\s]{3,}$/.test(nombre_user.trim()))
                return res
                  .status(400)
                  .json({
                    error:
                      "El nombre debe tener al menos 3 caracteres y solo contener letras",
                  });
        
              if (email_user && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email_user))
                return res.status(400).json({ error: "Correo electrónico no válido" });

              if (rol_user && !/^(admin|coordinador)$/i.test(rol_user))
                return res.status(400).json({ error: "ROL  no válido" });

              if (contra_user && !/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(contra_user))
                return res
                  .status(400)
                  .json({
                    error:
                      "La contraseña debe tener al menos 6 caracteres, incluyendo al menos una letra y un número",
                  });
                  /*if (id_doc && !/^\d{6}$/.test(id_doc))
                    return res
                  .status(400)
                  .json({
                    error:
                    "EL id  debe tener al  6 ",
                      });*/
        
              if (estatus_user !== undefined && ![0, 1].includes(estatus_user))
                return res
                  .status(400)
                  .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
        
              const updated = await this.app.updateUser(id, {
                nombre_user,
                email_user,
                rol_user,
                contra_user,
                id_doc,
                estatus_user,
              });
              if (!updated)
                return res
                  .status(404)
                  .json({ error: "Usuario no encontrado o sin cambios" });
        
              return res.status(200).json({ message: "Usuario actualizado con éxito" });
            } catch (error) {
              if (error instanceof Error) {
                return res
                  .status(500)
                  .json({
                    error: "Error interno del servidor",
                    details: error.message,
                  });
              }
              return res.status(500).json({ error: "Error interno del servidor" });
            }
          }
          async deleteUser(req: Request, res: Response) {
            try {
              const id = parseInt(req.params.id);
              if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
        
              const deleted = await this.app.deleteUser(id);
              if (!deleted)
                return res.status(404).json({ error: "Usuario no encontrado" });
        
              return res.status(200).json({ message: "Usuario eliminado con éxito" });
            } catch (error) {
              if (error instanceof Error) {
                return res
                  .status(500)
                  .json({
                    error: "Error interno del servidor",
                    details: error.message,
                  });
              }
              return res.status(500).json({ error: "Error interno del servidor" });
            }
          }
    



}