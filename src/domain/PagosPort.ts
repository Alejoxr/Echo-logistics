import { PagosInterface } from "./PagosInterface";

export interface PagosPort{
    createPagos(pagos:Omit<PagosInterface,"id">): Promise<number>;//Create pagos
    getPagosById(id:number): Promise<PagosInterface | null>;
    getAllPagos(): Promise<PagosInterface[]>;
    updatePagos(id:number, pagos:Partial<PagosInterface>): Promise<boolean>;
    deletePagos(id:number): Promise<boolean>;
    getPagosByestado_pago(estado_pago:string): Promise<PagosInterface[]>;
}
