import { ClientApplicationService } from "../../application/ClientesApplicationService";
import { Request, Response } from "express";
import { ClientInterface } from "../../domain/ClientesInterface";

export class ClientesController{
    private app: ClientApplicationService;
    constructor(application: ClientApplicationService){
        this.app = application;
    }
    
    createClient(req: Request, res: Response) {
        try{
            const {nombre, telefono, email, empresa, direccion, estadoBD} = req.body;
            if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(nombre.trim()))
                return res
                .status(400)
                .json({
                    error: "Error en el nombre, solo debe contener letras"
                });
            if(!/^\d{10}$/.test(telefono))
                return res
                .status(400)
                .json({
                    error: "Error en el teléfono, debe contener 10 dígitos"
                });
            if(!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
                return res
                .status(400)
                .json({
                    error: "Error en el correo electrónico"
                });
            if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(empresa.trim()))
                return res
                .status(400)
                .json({
                    error: "Error en el nombre de la empresa, solo debe contener letras"
                });
           
            const client: Omit<ClientInterface, "id"> = {nombre, telefono, email, empresa, direccion, estadoBD};
            const clientId = this.app.createClient(client);
            return res
            .status(201)
            .json({message: "Cliente creado con éxito", clientId});
        } catch (error) {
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

    async getClientById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const client = await this.app.getClientById(id);
            if (!client)
                return res.status(404).json({ error: "Cliente no encontrado" });
            return res.status(200).json(client);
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

    async getClientByEmail(req: Request, res: Response) {
        try {
            const email = req.params.email;
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
                return res.status(400).json({ error: "Error en el correo electrónico" });
            const client = await this.app.getClientByEmail(email);
            if (!client)
                return res.status(404).json({ error: "Cliente no encontrado" });
            return res.status(200).json(client);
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

    async getAllClients(req: Request, res: Response): Promise<Response> {
        try {
            const clients = await this.app.getAllClient
            ();
            return res.status(200).json(clients);
        } catch (error) {
            return res.status(500).json({ message: "Error al obtener clientes", error });
        }
    }
    async updateClient(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const { nombre, telefono, email, empresa, direccion, estadoBD } = req.body;
            //Validaciones antes de actualizar
            if (nombre && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(nombre.trim()))
                return res
                    .status(400)
                    .json({
                        error: "Error en el nombre, solo debe contener letras"
                    });

            if (telefono && !/^\d{10}$/.test(telefono))
                return res
                    .status(400)
                    .json({
                        error: "Error en el teléfono, debe contener 10 dígitos"
                    });

            if (email && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email))
                return res
                    .status(400)
                    .json({
                        error: "Error en el correo electrónico"
                    });

            if (empresa && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(empresa.trim()))
                return res
                    .status(400)
                    .json({
                        error: "Error en el nombre de la empresa, solo debe contener letras"
                    });
                    
            const updated = await this.app.updateClient(id, { 
                nombre, 
                telefono, 
                email, 
                empresa, 
                direccion, 
                estadoBD 
            });

            if (!updated)
                return res
                .status(404)
                .json({ error: "Cliente no encontrado o sin cambios" });

            return res.status(200).json({ message: "Cliente actualizado con éxito" });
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

    async deleteClient(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            
            const deleted = await this.app.deleteClient(id);
            if (!deleted)
                return res.status(404).json({ error: "Cliente no encontrado o sin cambios" });

            return res.status(200).json({ message: "Cliente eliminado con éxito" });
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

