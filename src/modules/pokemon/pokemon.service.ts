import { Injectable, ConflictException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PokemonRepository } from './pokemon.repository';

@Injectable()
export class PokemonService {
  constructor(
    private readonly pokemonRepository: PokemonRepository
  ) {}

  // create pokemon
  async bash(pokemon: any, ability: any, relation: any): Promise<any> {
    await this.pokemonRepository.bashPokemon(pokemon);
    const result = await this.pokemonRepository.bashAbility(ability, relation);
    return result;
  }

  async findAll(): Promise<any[]> {
    return this.pokemonRepository.findAll();
  }

  async findOne(id: number): Promise<any> {
    const data = await this.pokemonRepository.findById(id);
    if (!data) {
      throw new NotFoundException('Pokemon not found');
    }
    return data;
  }
}