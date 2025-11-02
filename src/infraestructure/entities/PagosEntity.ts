import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { cargas } from "./CargasEntity";

@Entity()  //inyecta la entidad a la base de datos
export class pagos{

    @PrimaryGeneratedColumn()
    id_pago!: number;

    @ManyToOne(() => cargas) // Relación Many-to-One
    @JoinColumn({ name: 'id_carga' }) // Clave foránea
    transportista!: cargas;

    @Column({type: 'int'})
    id_carga!: number;

    @Column({type: 'decimal', precision: 10, scale: 2})
    monto!: number;

    @Column({type: 'date'})
    fecha_pago!: Date;

    @Column({type: 'varchar', length: 50})
    estado_pago!: string;

    @Column({type: 'text'})
    motivo_rechazo!: string;

    @Column({type: 'int'})
    estadoBD!: number;
}