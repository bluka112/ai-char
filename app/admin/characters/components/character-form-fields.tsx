"use client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type CharacterFormFieldsProps = {
  character?: {
    name: string;
    image: string;
    personality: string;
  };
};

export function CharacterFormFields({ character }: CharacterFormFieldsProps) {
  return (
    <div className="grid gap-4">
      <label className="grid gap-2 text-sm font-medium text-zinc-700">
        Name
        <Input
          name="name"
          required
          defaultValue={character?.name}
          placeholder="Mira"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-zinc-700">
        Image URL
        <Input
          name="image"
          required
          type="url"
          defaultValue={character?.image}
          placeholder="https://example.com/avatar.png"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-zinc-700">
        Personality
        <Textarea
          name="personality"
          required
          rows={5}
          defaultValue={character?.personality}
          placeholder="Warm, curious, direct, and witty."
        />
      </label>
    </div>
  );
}
