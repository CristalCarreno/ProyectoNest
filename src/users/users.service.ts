import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { registerDto } from './dto/register.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity'; 

@Injectable()
export class UsersService {

  // EL CONSTRUCTOR INYECTA EL REPOSITORIO DE LA ENTIDAD USER PARA INTERACTUAR CON LA BASE DE DATOS
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>
  ) {}

  // MÉTODO ASÍNCRONO PARA REGISTRAR O CREAR UN NUEVO USUARIO
  async create(user: registerDto) {
    // 1. BUSCAMOS EN LA BASE DE DATOS SI YA EXISTE UN USUARIO CON EL MISMO EMAIL
    const exist = await this.userRepo.findOne({ where: { email: user.email } });
    
    // 2. SI EL USUARIO EXISTE, SE LANZA UNA EXCEPCIÓN DE CONFLICTO (HTTP 409)
    if (exist) {
      throw new ConflictException('El email ya está registrado');
    }

    // 3. SI NO EXISTE, ENCRIPTAMOS LA CONTRASEÑA USANDO BCRYPT CON 10 RONDAS DE SALADO
    const hashed = await bcrypt.hash(user.password, 10);

    // 4. CREAMOS LA INSTANCIA DE LA ENTIDAD USER SOBREESCRIBIENDO LA CONTRASEÑA ENCRIPTADA
    const newUser = this.userRepo.create({
      ...user,
      password: hashed
    });

    // 5. GUARDAMOS EL NUEVO USUARIO EN LA BASE DE DATOS Y LO RETORNAMOS
    return this.userRepo.save(newUser);
  }

  // MÉTODO ASÍNCRONO PARA BUSCAR UN USUARIO POR SU EMAIL INCLUYENDO EXPLÍCITAMENTE LA CONTRASEÑA
  async findByEmail(email: string) {
    return this.userRepo
      .createQueryBuilder('user')         // INICIA EL CONSTRUCTOR DE CONSULTAS SQL PARA LA TABLA USER
      .addSelect('user.password')         // FUERZA A LA CONSULTA A TRAER EL CAMPO PASSWORD (ÚTIL SI TIENE SELECT: FALSE EN LA ENTIDAD)
      .where('user.email = :email', { email }) // FILTRA LA BUSQUEDA POR EL EMAIL PROPORCIONADO
      .getOne();                          // OPTIENE UN SOLO REGISTRO O NULL SI NO LO ENCUENTRA
  }

  // MÉTODO ASÍNCRONO PARA BUSCAR UN USUARIO POR SU ID
  async findById(id: number) {
    // BUSCA DIRECTAMENTE EN EL REPOSITORIO USANDO UNA CONDICIÓN WHERE CON EL ID
    return this.userRepo.findOne({ where: { id } });
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}