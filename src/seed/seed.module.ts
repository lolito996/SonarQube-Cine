import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { UsersModule } from 'src/users/users.module';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // Importa la entidad User
    UsersModule, // Importa el módulo de usuarios
  ],
  providers: [SeedService],
  controllers: [SeedController],
})
export class SeedModule {}
