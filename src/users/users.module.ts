import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';
import { AdminSeed } from './admin.seed';
import { RolesGuard } from '../auth/roles.guard';


@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, AdminSeed, RolesGuard],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
