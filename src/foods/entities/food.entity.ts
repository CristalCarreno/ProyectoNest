import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity ()
export class Food {
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    name!:string;
    @Column()
    price!:string;
     @Column()
    description!:string;
     @Column()
    img!:string;
     @Column()
    category!:string;
     @Column( {default: true})
    isAvaliable!:boolean;
}
