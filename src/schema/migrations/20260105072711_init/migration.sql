-- DropForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" DROP CONSTRAINT "PokemonsAbilites_abilities_id_fkey";

-- DropForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" DROP CONSTRAINT "PokemonsAbilites_pokemon_id_fkey";

-- DropIndex
DROP INDEX "pokemon_db"."PokemonsAbilites_abilities_id_key";

-- DropIndex
DROP INDEX "pokemon_db"."PokemonsAbilites_pokemon_id_key";

-- AlterTable
ALTER TABLE "pokemon_db"."PokemonsAbilites" ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "PokemonsAbilites_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" ADD CONSTRAINT "PokemonsAbilites_pokemon_id_fkey" FOREIGN KEY ("pokemon_id") REFERENCES "pokemon_db"."Pokemons"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" ADD CONSTRAINT "PokemonsAbilites_abilities_id_fkey" FOREIGN KEY ("abilities_id") REFERENCES "pokemon_db"."Abilities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
