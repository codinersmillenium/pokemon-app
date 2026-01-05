// src/modules/users/pokemon.controller.ts
import { Controller, Post, Body, Get, Param, UseGuards, HttpCode, HttpStatus, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { PokemonService } from '../pokemon.service';
import { PokemonDto } from './pokemon.dto';
import { downloadFile } from '../../../shared/utils';
import { join } from 'path';

@ApiTags('pokemon (v1)')
@Controller({
  path: 'Pokemon',
  version: '1',
})
export class PokemonControllerV1 {
  constructor(private readonly PokemonService: PokemonService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse({ status: 201, description: 'Pokemon successfully registered.' })
  async bash(@Body() payload: PokemonDto) {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + payload.id +"/");
    const data: any = await response.json();
    if (data.weight < 100) {
      throw new BadRequestException('Pokémon weighing less than 100 kg...');
    }
    const filename = data.name + ".png";
    const destination = join(process.cwd(), 'public', filename);
    const url = process.env.APP_HOST + ":" +  process.env.APP_PORT + "/public/" + filename;
    await downloadFile(data.sprites.other['official-artwork'].front_default, destination);
    var _dataPokemons: any = {
      id: data.order,
      name: data.name,
      base_experience: data.base_experience,
      weight: data.weight,
      image_path: url
    }
    var _dataAbilities: any = [];
    var _dataPokemonAbilities: any = [];
    for (const obj in data.abilities) {
      const arr = data.abilities[obj];
      if (arr.is_hidden) {
        const str = arr.ability.url;
        const _str = str.split("/");
        const id = parseInt(_str[6]);
        _dataAbilities.push({
          id: id,
          name: arr.ability.name
        });
        _dataPokemonAbilities.push({
          pokemon_id: _dataPokemons.id,
          abilities_id: id
        })
      }
    }
    const pokemon = await this.PokemonService.bash(_dataPokemons, _dataAbilities, _dataPokemonAbilities); 
    return { data: pokemon, message: 'Pokemon registered successfully' }; 
  }

  @Get()
  async getAll() {
    return this.PokemonService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: number) {
    return this.PokemonService.findOne(id);
  }
}