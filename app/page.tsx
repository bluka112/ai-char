"use client";

import { useQuery } from "@apollo/client/react";
import gql from "graphql-tag";
import Link from "next/link";

type Character = {
  id: string;
  name: string;
  image: string;
  personality: string;
};

type CharactersQueryData = {
  getAllCharacters: Character[];
};

const GET_ALL_CHARACTERS = gql`
  query HomeCharacters {
    getAllCharacters {
      id
      name
      image
      personality
    }
  }
`;

export default function Home() {
  const { data, loading, error } =
    useQuery<CharactersQueryData>(GET_ALL_CHARACTERS);
  const characters = data?.getAllCharacters ?? [];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-5 py-8 text-zinc-950 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="border-b border-zinc-200 pb-6">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-700">
            AI Character Chat
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">
            Choose a character
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Pick a character to open their conversation page.
          </p>
        </header>

        {loading ? (
          <div className="rounded-lg border border-zinc-200 bg-white p-8 text-sm text-zinc-600 shadow-sm">
            Loading characters...
          </div>
        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-white p-8 text-sm text-red-700 shadow-sm">
            Failed to load characters.
          </div>
        ) : characters.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center shadow-sm">
            <h2 className="text-lg font-semibold">No characters yet</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Add characters from the admin panel first.
            </p>
          </div>
        ) : (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {characters.map((character) => (
              <Link
                key={character.id}
                href={`/characters/${character.id}`}
                className="group rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-teal-700 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  {/* Character images are arbitrary remote URLs stored in the database. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={character.image}
                    alt={character.name}
                    className="h-16 w-16 rounded-md border border-zinc-200 object-cover"
                  />
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold">
                      {character.name}
                    </h2>
                    <p className="mt-1 line-clamp-3 text-sm text-zinc-600">
                      {character.personality}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium text-teal-700 group-hover:text-teal-800">
                  Start chatting
                </p>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
