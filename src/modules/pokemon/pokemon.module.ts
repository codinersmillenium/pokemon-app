// src/modules/users/user.module.ts
import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { SharedAuthModule } from '../../shared/auth/auth.module';
import { PokemonService } from './pokemon.service';
import { PokemonRepository } from './pokemon.repository';
import { PokemonControllerV1 } from './v1/pokemon.controller';

@Module({
  imports: [
    PrismaModule,
    SharedAuthModule
  ],
  controllers: [PokemonControllerV1],
  providers: [PokemonService, PokemonRepository],
  exports: [PokemonService],
})
export class PokemonModule {}