// src/modules/users/users.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class PokemonRepository {  
  constructor(private readonly prisma: PrismaService) {} 

  // bash pokemons
  async bashPokemon(data: any): Promise<any> {
    const result: any = await this.prisma.pokemons.createMany({
      data: data
    })
    
    return result;
  }

  async bashAbility(data: any, relation: any): Promise<any> {
    const result: any = await this.prisma.abilities.createMany({
      data: data
    })
    await this.prisma.pokemonsAbilites.createMany({
      data: relation
    })
    return result;
  }

  // find by id
  async findById(id: number): Promise<any> {
    
    const result: any = await this.prisma.pokemons.findUnique({
      where: { id },
      include: {
        PokemonsAbilites: {
          include: {
            abilities: true
          }
        },
      },
    });
    return result; 
  }

  // find all pokemon
  async findAll(): Promise<any[]> {
    const result: any[] = await this.prisma.pokemons.findMany({
      orderBy: {
        weight: 'desc',
      },
    });
    return result;
  }
}