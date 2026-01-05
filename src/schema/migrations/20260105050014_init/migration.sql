-- CreateTable
CREATE TABLE "pokemon_db"."Pokemons" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "base_experience" INTEGER NOT NULL,
    "weight" INTEGER NOT NULL,
    "image_path" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pokemons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pokemon_db"."Abilities" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Abilities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pokemon_db"."PokemonsAbilites" (
    "pokemon_id" INTEGER NOT NULL,
    "abilities_id" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Abilities_name_key" ON "pokemon_db"."Abilities"("name");

-- CreateIndex
CREATE UNIQUE INDEX "PokemonsAbilites_pokemon_id_key" ON "pokemon_db"."PokemonsAbilites"("pokemon_id");

-- CreateIndex
CREATE UNIQUE INDEX "PokemonsAbilites_abilities_id_key" ON "pokemon_db"."PokemonsAbilites"("abilities_id");

-- AddForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" ADD CONSTRAINT "PokemonsAbilites_pokemon_id_fkey" FOREIGN KEY ("pokemon_id") REFERENCES "pokemon_db"."Pokemons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pokemon_db"."PokemonsAbilites" ADD CONSTRAINT "PokemonsAbilites_abilities_id_fkey" FOREIGN KEY ("abilities_id") REFERENCES "pokemon_db"."Abilities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
