"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Plus, Edit, Trash2, Upload, Save } from "lucide-react";

interface Character {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrompt: string;
  greetingText: string;
}

export default function AdminCharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState<Character | null>(
    null
  );
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      const response = await fetch("/api/character");
      const data = await response.json();
      setCharacters(data);
    } catch (error) {
      console.error("Failed to fetch characters:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCharacter = async (id: string) => {
    try {
      const response = await fetch(`/api/character/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        await fetchCharacters();
      } else {
        alert("Failed to delete character");
      }
    } catch (error) {
      console.error("Failed to delete character:", error);
      alert("Failed to delete character");
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const data = await response.json();
    return data.url;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUploading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const name = formData.get("name") as string;
      const description = formData.get("description") as string;
      const basePrompt = formData.get("basePrompt") as string;
      const greetingText = formData.get("greetingText") as string;
      const imageFile = formData.get("image") as File;

      if (!name || !description || !basePrompt || !greetingText || !imageFile) {
        alert("All fields are required");
        return;
      }

      // Upload image first
      const imageUrl = await uploadImage(imageFile);

      // Create character
      const response = await fetch("/api/character", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          image: imageUrl,
          basePrompt,
          greetingText,
        }),
      });

      if (response.ok) {
        await fetchCharacters();
        setDialogOpen(false);
        (event.target as HTMLFormElement).reset();
      } else {
        alert("Failed to create character");
      }
    } catch (error) {
      console.error("Failed to create character:", error);
      alert("Failed to create character");
    } finally {
      setUploading(false);
    }
  };

  const onSubmitEdit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUploading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const name = formData.get("name") as string;
      const description = formData.get("description") as string;
      const basePrompt = formData.get("basePrompt") as string;
      const greetingText = formData.get("greetingText") as string;
      const imageFile = formData.get("image") as File;

      let imageUrl = editingCharacter!.image;

      if (imageFile && imageFile.size > 0) {
        // Upload new image
        imageUrl = await uploadImage(imageFile);
      }

      // Update character
      const response = await fetch(`/api/character/${editingCharacter!.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          image: imageUrl,
          basePrompt,
          greetingText,
        }),
      });

      if (response.ok) {
        await fetchCharacters();
        setEditDialogOpen(false);
        setEditingCharacter(null);
      } else {
        alert("Failed to update character");
      }
    } catch (error) {
      console.error("Failed to update character:", error);
      alert("Failed to update character");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white gradient-text mb-2">
            Character Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Create, edit, and manage your AI characters
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 neon-glow">
              <Plus className="w-4 h-4 mr-2" />
              Create Character
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="gradient-text">
                Create New Character
              </DialogTitle>
              <DialogDescription>
                Add a new character to the system.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="custom-input"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  required
                  className="custom-input"
                />
              </div>
              <div>
                <Label htmlFor="basePrompt">Base Prompt</Label>
                <textarea
                  id="basePrompt"
                  name="basePrompt"
                  required
                  className="w-full p-2 border rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 custom-input"
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="greetingText">Greeting Text</Label>
                <textarea
                  id="greetingText"
                  name="greetingText"
                  required
                  className="w-full p-2 border rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 custom-input"
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="image">Image</Label>
                <Input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  required
                  className="custom-input"
                />
              </div>
              <Button
                type="submit"
                disabled={uploading}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 neon-glow"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create
                  </>
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {characters.length === 0 ? (
        <div className="text-center py-12 fade-in-up">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
            <svg
              className="w-10 h-10 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            No characters found
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Create your first character to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {characters.map((character, index) => (
            <div
              key={character.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover fade-in-up card-modern"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-64 relative overflow-hidden">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-scale-down group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white gradient-text">
                  {character.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-3">
                  {character.description}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingCharacter(character);
                      setEditDialogOpen(true);
                    }}
                    className="flex-1 border-blue-500 text-blue-500 hover:bg-blue-50"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this character?"
                        )
                      )
                        deleteCharacter(character.id);
                    }}
                    className="flex-1 border-red-500 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Character</DialogTitle>
            <DialogDescription>Update the character details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmitEdit} className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Name</Label>
              <Input
                id="edit-name"
                name="name"
                defaultValue={editingCharacter?.name}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Input
                id="edit-description"
                name="description"
                defaultValue={editingCharacter?.description}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-basePrompt">Base Prompt</Label>
              <textarea
                id="edit-basePrompt"
                name="basePrompt"
                defaultValue={editingCharacter?.basePrompt}
                required
                className="w-full p-2 border rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="edit-greetingText">Greeting Text</Label>
              <textarea
                id="edit-greetingText"
                name="greetingText"
                defaultValue={editingCharacter?.greetingText}
                required
                className="w-full p-2 border rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
                rows={4}
              />
            </div>
            <div>
              <Label>Current Image</Label>
              {editingCharacter && (
                <Image
                  src={editingCharacter.image}
                  alt={editingCharacter.name}
                  width={100}
                  height={100}
                  className="object-cover rounded mb-2"
                />
              )}
            </div>
            <div>
              <Label htmlFor="edit-image">New Image (optional)</Label>
              <Input
                id="edit-image"
                name="image"
                type="file"
                accept="image/*"
              />
            </div>
            <Button
              type="submit"
              disabled={uploading}
              className="bg-blue-500 hover:bg-blue-600"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
