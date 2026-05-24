/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogForm,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Character } from "@/lib/generated/prisma/client";
import gql from "graphql-tag";
import { GET_ALL_CHARACTERS } from "../page";
import { buttonVariants } from "@/components/ui/button";
import { CharacterFormFields } from "./character-form-fields";
import { useMutation } from "@apollo/client/react";

type CharacterDialogData = {
  id: string;
  name: string;
  image: string;
  personality: string;
};

export function EditCharacterDialog({
  character,
}: {
  character: CharacterDialogData;
}) {
  const UPDATE_CHARACTER_MUTATION = gql`
    mutation UpdateCharacter($id: ID!, $input: CharacterInput!) {
      updateCharacter(id: $id, input: $input) {
        id
        name
        image
        personality
        createdAt
      }
    }
  `;
  type UpdateCharacterMutationResponse = {
    updateCharacter: Character;
  };
  type UpdateCharacterInput = {
    image: string;
    name: string;
    personality: string;
  };
  type UpdateCharacterVars = {
    id: string;
    input: UpdateCharacterInput;
  };
  const [updateCharacterFn] = useMutation<
    UpdateCharacterMutationResponse,
    UpdateCharacterVars
  >(UPDATE_CHARACTER_MUTATION);
  const updateCharacter = async (form: any) => {
    const { id, ...input } = Object.fromEntries(
      form,
    ) as UpdateCharacterInput & { id: string };
    await updateCharacterFn({
      variables: { input, id },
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
      <DialogTrigger className={buttonVariants("outline")}>Edit</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit character</DialogTitle>
          <DialogDescription>
            Update {character.name} profile.
          </DialogDescription>
        </DialogHeader>

        <DialogForm action={updateCharacter} className="grid gap-5">
          <input type="hidden" name="id" value={character.id} />
          <CharacterFormFields character={character} />
          <DialogFooter>
            <DialogClose className={buttonVariants("outline")}>
              Cancel
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogForm>
      </DialogContent>
    </Dialog>
  );
}
