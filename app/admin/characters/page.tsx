"use client";

import { useQuery } from "@apollo/client/react";
import gql from "graphql-tag";
import { AdminHeader } from "./components/admin-header";

import { CharacterTable } from "./components/character-table";
import { Character } from "@/lib/generated/prisma/client";
import { CreateCharacterDialog } from "./components/character-create";

type CharactersQueryData = {
  getAllCharacters: Character[];
};

export const GET_ALL_CHARACTERS = gql`
  query GetAllCharacters {
    getAllCharacters {
      id
      name
      image
      personality
      createdAt
    }
  }
`;

export default function CharactersAdminPage() {
  const { data, loading, error } =
    useQuery<CharactersQueryData>(GET_ALL_CHARACTERS);
  const characters = data?.getAllCharacters ?? [];

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50 px-5 py-8 text-zinc-950 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-6xl rounded-lg border border-zinc-200 bg-white p-8 text-sm text-zinc-600 shadow-sm">
          Loading characters...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-zinc-50 px-5 py-8 text-zinc-950 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-6xl rounded-lg border border-red-200 bg-white p-8 text-sm text-red-700 shadow-sm">
          Failed to load characters.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-5 py-8 text-zinc-950 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <AdminHeader
          characterCount={characters.length}
          actions={<CreateCharacterDialog />}
        />
        <CharacterTable characters={characters} />
      </div>
    </main>
  );
}
