export interface PagosInterface{
    id:number;
    id_carga:number;
    monto:number;
    fecha_pago:Date;
    estado_pago: string;
    motivo_rechazo:string;
    estadoBD:number;
}
