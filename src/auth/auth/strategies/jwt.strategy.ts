import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
// LA CLASE EXTIENDE DE PASSPORTSTRATEGY USANDO LA ESTRATEGIA DE PASSPORT-JWT PARA PROTEGER RUTAS
export class JwtStrategy extends PassportStrategy(Strategy) {
  
  // INYECTAMOS EL SERVICIO DE USUARIOS PARA PODER BUSCAR AL USUARIO EN LA BASE DE DATOS MÁS ADELANTE
  constructor(private usersService: UsersService) {
    // LLAMAMOS AL CONSTRUCTOR DE PASSPORTSTRATEGY (SUPER) PARA CONFIGURAR CÓMO SE EXTRAERÁ Y VALIDARÁ EL TOKEN
    super({
      // 1. EXTRAE EL TOKEN JWT DEL ENCABEZADO DE LA PETICIÓN HTTP COMO UN 'BEARER TOKEN' (Authorization: Bearer <token>)
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // 2. SI EL TOKEN YA EXPIRÓ, RECHAZA LA PETICIÓN AUTOMÁTICAMENTE (FALSE SIGNIFICA QUE NO IGNORA LA EXPIRACIÓN)
      ignoreExpiration: false,
      
      // 3. LA LLAVE SECRETA CON LA QUE SE VERIFICARÁ QUE EL TOKEN SEA AUTÉNTICO Y NO HAYA SIDO MANIPULADO
      secretOrKey: process.env.JWT_SECRET || 'tu_secreto_aqui',
    });
  }

  // ESTE MÉTODO SE EJECUTA AUTOMÁTICAMENTE SI EL TOKEN ES VÁLIDO Y NO HA EXPIRADO
  // EL 'PAYLOAD' ES EL OBJETO DECODIFICADO QUE VIENE DENTRO DEL JWT (CONTIENE LOS DATOS DEL USUARIO)
  async validate(payload: { sub: number; email: string }) {
    
    // CORRECCIÓN/MEJORA DE SEGURIDAD: BUSCAMOS AL USUARIO EN LA BASE DE DATOS UTILIZANDO EL ID ('SUB' DEL PAYLOAD)
    const user = await this.usersService.findById(payload.sub);
    
    // SI EL USUARIO YA NO EXISTE EN LA BASE DE DATOS (POR EJEMPLO, FUE ELIMINADO), LANZA UN ERROR HTTP 401 UNAUTHORIZED
    if (!user) {
      throw new UnauthorizedException();
    }
    
    // SI TODO ESTÁ BIEN, RETORNAMOS EL USUARIO. PASSPORT LO INYECTARÁ AUTOMÁTICAMENTE EN EL OBJETO DE LA PETICIÓN (req.user)
    return user;
  }
}