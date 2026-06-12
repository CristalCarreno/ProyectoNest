import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from 'src/users/dto/login.dto';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt'; // CORRECCIÓN: NOMBRE CORRECTO DE LA LIBRERÍA 'BCRYPT'

@Injectable()
export class AuthService {
    
    // INYECTAMOS EL SERVICIO DE USUARIOS Y EL SERVICIO DE JWT
    constructor(
        private userService: UsersService,
        private jwtService: JwtService,
    ) {}

    // MÉTODO ASÍNCRONO PARA INICIAR SESIÓN Y VALIDAR CREDENCIALES
    async login(logindto: LoginDto) {
        
        // 1. BUSCAMOS AL USUARIO EN LA BASE DE DATOS USANDO EL EMAIL INSTANCIADO EN EL DTO
        const user = await this.userService.findByEmail(logindto.email);
        
        // 2. SI EL USUARIO NO EXISTE, LANZAMOS UN ERROR HTTP 401 (UNAUTHORIZED)
        if (!user) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        // 3. COMPARAMOS LA CONTRASEÑA EN TEXTO PLANO CON LA CONTRASEÑA ENCRIPTADA EN LA BASE DE DATOS
        const match = await bcrypt.compare(logindto.password, user.password);
        
        // CORRECCIÓN: TODO ESTE BLOQUE AHORA SÍ ESTÁ DENTRO DEL MÉTODO LOGIN
        // 4. SI LAS CONTRASEÑAS NO COINCIDEN, LANZAMOS UN ERROR HTTP 401
        if (!match) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        // 5. DEFINIMOS EL CONTENIDO ESENCIAL (PAYLOAD) QUE IRÁ DENTRO DEL TOKEN JWT
        const payload = { sub: user.id, email: user.email };

        // 6. RETORNAMOS EL TOKEN FIRMADO Y LOS DATOS BÁSICOS DEL USUARIO AUTENTICADO
        return {
            access_token: this.jwtService.sign(payload), // GENERA EL JWT AUTOMÁTICAMENTE
            user: { 
                id: user.id, 
                email: user.email, 
                name: user.name 
            }
        };
    } // CIERRE CORRECTO DEL MÉTODO LOGIN
} // CIERRE CORRECTO DE LA CLASE AUTHSERVICE