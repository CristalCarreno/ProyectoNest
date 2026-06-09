//DATA TRANSFER OBJECT

import { IsNotEmpty, IsNumber, IsString } from "class-validator";

//ENTITY ES LA BASE DE DATOS PA QUE PUEDAS IMPRTAR 
export class CreateFoodDto {
    //agregamos datos para darle las validaciones 

    @IsNotEmpty() //son decoradores que no permiten que otros datos sean ingresados 
    @IsString()
    name!:string;
    @IsNotEmpty()
    @IsString()
    price!:string;
    @IsNotEmpty()
     @IsString()
    description!:string;
    @IsNotEmpty()
     @IsString()
    img!:string;
    @IsNotEmpty()
     @IsString()
    category!:string;
}
