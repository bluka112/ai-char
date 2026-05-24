/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { CharacterFormFields } from "./character-form-fields";
import { useMutation } from "@apollo/client/react";
import gql from "graphql-tag";
import { Character } from "@/lib/generated/prisma/client";
import { GET_ALL_CHARACTERS } from "../page";

export function CreateCharacterDialog() {
  const CREATE_CHARACTER_MUTATION = gql`
    mutation AddCharacter($input: CharacterInput!) {
      addCharacter(input: $input) {
        id
        name
        image
        personality
        createdAt
      }
    }
  `;
  type CreateCharacterMutationResponse = {
    addCharacter: Character;
  };
  type CreateCharacterInput = {
    image: string;
    name: string;
    personality: string;
  };
  type CreateCharacterVars = {
    input: CreateCharacterInput;
  };
  const [createCharacterFn] = useMutation<
    CreateCharacterMutationResponse,
    CreateCharacterVars
  >(CREATE_CHARACTER_MUTATION);
  const createCharacter = async (form: any) => {
    const input = Object.fromEntries(form) as CreateCharacterInput;
    await createCharacterFn({
      variables: { input },
      onCompleted: () => {
        alert("amijilttai negemdlee");
      },
      onError: () => {
        alert("aldaa");
      },
      refetchQueries: [GET_ALL_CHARACTERS],
    });
  };

  return (
    <Dialog>
      <DialogTrigger className={buttonVariants()}>Add character</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add character</DialogTitle>
          <DialogDescription>Create a new chat persona.</DialogDescription>
        </DialogHeader>

        <DialogForm action={createCharacter} className="grid gap-5">
          <CharacterFormFields />

          <DialogFooter>
            <DialogClose className={buttonVariants("outline")}>
              Cancel
            </DialogClose>
            <Button type="submit">Create character</Button>
          </DialogFooter>
        </DialogForm>
      </DialogContent>
    </Dialog>
  );
}
