"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import gql from "graphql-tag";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent } from "react";

type Chat = {
  id: string;
  context: string;
  type: "receive" | "send";
  createdAt: string;
};

type Character = {
  id: string;
  name: string;
  image: string;
  personality: string;
};

type Conversation = {
  id: string;
  character: Character;
  chats: Chat[];
};

type ConversationQueryData = {
  getConversationByCharacterId: Conversation;
};

type ConversationQueryVars = {
  characterId: string;
};

type ChatMutationData = {
  chatWithCharacter: Chat;
};

type ChatMutationVars = {
  characterId: string;
  context: string;
};

const GET_CONVERSATION_BY_CHARACTER_ID = gql`
  query CharacterConversation($characterId: String!) {
    getConversationByCharacterId(characterId: $characterId) {
      id
      character {
        id
        name
        image
        personality
      }
      chats {
        id
        context
        type
        createdAt
      }
    }
  }
`;

const CHAT_WITH_CHARACTER = gql`
  mutation ChatWithCharacter($characterId: String!, $context: String!) {
    chatWithCharacter(characterId: $characterId, context: $context) {
      id
      context
      type
      createdAt
    }
  }
`;

export default function CharacterConversationPage() {
  const params = useParams<{ characterId: string }>();
  const characterId = params.characterId;
  const { data, loading, error } = useQuery<
    ConversationQueryData,
    ConversationQueryVars
  >(GET_CONVERSATION_BY_CHARACTER_ID, {
    variables: { characterId },
  });
  const [chatWithCharacter, { loading: sending }] = useMutation<
    ChatMutationData,
    ChatMutationVars
  >(CHAT_WITH_CHARACTER, {
    refetchQueries: [
      {
        query: GET_CONVERSATION_BY_CHARACTER_ID,
        variables: { characterId },
      },
    ],
  });

  const conversation = data?.getConversationByCharacterId;

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const context = String(formData.get("context") ?? "").trim();

    if (!context) {
      return;
    }

    form.reset();
    await chatWithCharacter({
      variables: { characterId, context },
    });
  }

  if (loading) {
    return (
      <main className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-5 py-8">
        <div className="mx-auto max-w-4xl rounded-lg border border-zinc-200 bg-white p-8 text-sm text-zinc-600 shadow-sm">
          Loading conversation...
        </div>
      </main>
    );
  }

  if (error || !conversation) {
    return (
      <main className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-5 py-8">
        <div className="mx-auto max-w-4xl rounded-lg border border-red-200 bg-white p-8 text-sm text-red-700 shadow-sm">
          Failed to load conversation. Sign in first, then try again.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-5 py-8 text-zinc-950 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <Link href="/" className="text-sm font-medium text-teal-700">
          Back to characters
        </Link>

        <header className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
          {/* Character images are arbitrary remote URLs stored in the database. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={conversation.character.image}
            alt={conversation.character.name}
            className="h-16 w-16 rounded-md border border-zinc-200 object-cover"
          />
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold">
              {conversation.character.name}
            </h1>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-600">
              {conversation.character.personality}
            </p>
          </div>
        </header>

        <section className="flex min-h-96 flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
          {conversation.chats.map((chat) => (
            <div
              key={chat.id}
              className={
                chat.type === "receive"
                  ? "ml-auto max-w-[80%] rounded-lg bg-teal-700 px-4 py-3 text-sm text-white"
                  : "mr-auto max-w-[80%] rounded-lg bg-zinc-100 px-4 py-3 text-sm text-zinc-800"
              }
            >
              {chat.context}
            </div>
          ))}
        </section>

        <form
          onSubmit={handleSend}
          className="flex gap-2 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm"
        >
          <input
            name="context"
            required
            placeholder="Type your message..."
            className="min-w-0 flex-1 rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
          <button
            type="submit"
            disabled={sending}
            className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-800 disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </main>
  );
}
