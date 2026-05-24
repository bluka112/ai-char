/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Character } from "@/lib/generated/prisma/client";
import gql from "graphql-tag";
import { GET_ALL_CHARACTERS } from "../page";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMutation } from "@apollo/client/react";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";

type CharacterDialogData = {
  id: string;
  name: string;
  image: string;
  personality: string;
};

export function DeleteCharacterDialog({
  character,
}: {
  character: CharacterDialogData;
}) {
  const DELETE_CHARACTER_MUTATION = gql`
    mutation DelCharacter($id: ID!) {
      delCharacter(id: $id) {
        id
        name
        image
        personality
        createdAt
      }
    }
  `;
  type DeleteCharacterMutationResponse = {
    deleteCharacter: Character;
  };
  type DeleteCharacterInput = {
    id: string;
  };
  const [deleteCharacterFn] = useMutation<DeleteCharacterMutationResponse>(
    DELETE_CHARACTER_MUTATION,
  );
  const deleteCharacter = async (form: any) => {
    const input = Object.fromEntries(form) as DeleteCharacterInput;
    await deleteCharacterFn({
      variables: { input, id: input.id },
      onCompleted: () => {
        alert("amijilttai shinchlegdlee");
      },
      onError: () => {
        alert("aldaa");
      },
      refetchQueries: [GET_ALL_CHARACTERS],
    });
  };

  return (
    <Dialog>
      <DialogTrigger className={buttonVariants("ghost")}>Delete</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete character</DialogTitle>
          <DialogDescription>
            This will remove {character.name} and all related conversations.
          </DialogDescription>
        </DialogHeader>

        <form action={deleteCharacter} className="grid gap-5">
          <input type="hidden" name="id" value={character.id} />
          <DialogFooter>
            <DialogClose className={buttonVariants("outline")}>
              Cancel
            </DialogClose>
            <Button type="submit" variant="destructive">
              Delete character
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
