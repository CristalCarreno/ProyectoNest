import { Controller, Post, Body } from '@nestjs/common'; // SE UNIFICARON LAS IMPORTACIONES DE @nestjs/common
import { AuthService } from "./auth.service";
// CORRECCIÓN: SE REPARÓ LA RUTA DE IMPORTACIÓN PARA APUNTAR A LA CARPETA CORRECTA DE USERS
import { LoginDto } from "src/users/dto/login.dto"; 

@Controller('auth')
export class AuthController {
  
  // INYECTAMOS EL SERVICIO DE AUTENTICACIÓN EN EL CONSTRUCTOR
  constructor(private readonly authService: AuthService) {}

  // DEFINIMOS EL ENDPOINT POST PARA LA RUTA http://localhost:3000/auth/login
  @Post('login')
  login(@Body() dto: LoginDto) {
    // CORRECCIÓN: PASAMOS EL OBJETO 'dto' COMPLETO COMO UN ÚNICO ARGUMENTO AL SERVICIO
    // EL SERVICIO SE ENCARGARÁ DE INTERCEPTAR EL EMAIL Y LA CONTRASEÑA ADENTRO
    return this.authService.login(dto);
  }
}