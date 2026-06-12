import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
// CORRECCIÓN: Se importó JwtModule que hacía falta para poder usarlo en los imports
import { JwtModule } from '@nestjs/jwt'; 

@Module({
  // CONTROLLERS: DEFINE LOS CONTROLADORES DE ESTE MÓDULO (MANEJAN LAS RUTAS HTTP DE AUTENTICACIÓN)
  controllers: [AuthController],

  // PROVIDERS: DEFINE LOS SERVICIOS QUE CONTIENEN LA LÓGICA DE NEGOCIO Y QUE SE PUEDEN INYECTAR
  providers: [AuthService],

  // IMPORTS: LISTA DE OTROS MÓDULOS QUE ESTE MÓDULO NECESITA PARA FUNCIONAR
  imports: [
    // IMPORTAMOS EL MÓDULO DE USUARIOS PARA PODER VALIDAR LAS CREDENCIALES CONTRA LA BASE DE DATOS
    UsersModule,

    // IMPORTAMOS PASSPORT PARA MANEJAR LAS ESTRATEGIAS DE SEGURIDAD (EJ. JWT, LOCAL)
    PassportModule,

    // CONFIGURAMOS EL MÓDULO DE JWT DE MANERA REGISTRADA/PERSONALIZADA
    JwtModule.register({
      // LLAVE SECRETA PARA FIRMAR LOS TOKENS (USA LA VARIABLE DE ENTORNO O UNA POR DEFECTO)
      secret: process.env.JWT_SECRET || 'secretodeamor',
      // CONFIGURACIÓN DE TIEMPO DE EXPIRACIÓN DEL TOKEN (1 HORA EN ESTE CASO)
      signOptions: { expiresIn: '1h' }
    })
  ]
})
export class AuthModule {}