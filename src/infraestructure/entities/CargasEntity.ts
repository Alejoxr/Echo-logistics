import {Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn} from "typeorm";
import { transportistas } from "./TransportistasEntity";
import { clientes } from "./ClientesEntity"

@Entity()  //inyecta la entidad a la base de datos
export class cargas{

    @PrimaryGeneratedColumn()
    id_carga!: number;

    @ManyToOne(() => clientes) // Relación Many-to-One
    @JoinColumn({ name: 'id_cliente' }) // Clave foránea
    clientes!: clientes;

    @Column({type: 'int'})
    id_cliente!: number;

    @ManyToOne(() => transportistas) // Relación Many-to-One
    @JoinColumn({ name: 'id_transportista' }) // Clave foránea
    transportista!: transportistas;

    @Column({ type: 'int' }) // Se mantiene el ID como número
    id_transportista!: number;
    
    @Column({type: 'varchar', length: 255})
    origen!: string;

    @Column({type: 'varchar', length: 255})
    destino!: string;

    @Column({type: 'date'})
    fecha_carga!: Date;

    @Column({type: 'date'})
    fecha_entrega!: Date;

    @Column({type: 'varchar'})
    estado_carga!: string;

    @Column({type: 'decimal', precision: 10, scale: 2})
    costo_envio!: number;

    @Column({type: 'text', nullable: true})
    observaciones!: string;

    @Column({type: 'int',default: 1 })
    estadoBD!: number;
 
}
