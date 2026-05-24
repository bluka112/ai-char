"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EditCharacterDialog } from "./character-upd";
import { DeleteCharacterDialog } from "./character-del";

export type CharacterTableItem = {
  id: string;
  name: string;
  image: string;
  personality: string;
  createdAt: string | Date;
};

type CharacterTableProps = {
  characters: CharacterTableItem[];
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
});

export function CharacterTable({ characters }: CharacterTableProps) {
  if (characters.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-zinc-950">
          No characters yet
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          Add the first character to start building chat personas.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Character</TableHead>
            <TableHead className="hidden md:table-cell">Personality</TableHead>
            <TableHead className="hidden lg:table-cell">Created</TableHead>
            <TableHead className="w-44 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {characters.map((character) => (
            <TableRow key={character.id}>
              <TableCell>
                <div className="flex min-w-48 items-center gap-3">
                  {/* Character images are arbitrary remote URLs stored in the database. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={character.image}
                    alt={character.name}
                    className="h-11 w-11 rounded-md border border-zinc-200 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-zinc-950">
                      {character.name}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden max-w-md md:table-cell">
                <p className="line-clamp-2 text-zinc-600">
                  {character.personality}
                </p>
              </TableCell>
              <TableCell className="hidden text-zinc-600 lg:table-cell">
                {dateFormatter.format(new Date(character.createdAt))}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <EditCharacterDialog character={character} />
                  <DeleteCharacterDialog character={character} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
