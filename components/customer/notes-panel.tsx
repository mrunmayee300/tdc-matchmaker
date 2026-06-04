"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getNotes, addNote } from "@/lib/storage";
import type { Note } from "@/types";

export function NotesPanel({ customerId }: { customerId: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    setNotes(getNotes(customerId));
  }, [customerId]);

  const handleAdd = () => {
    if (!content.trim()) return;
    const note = addNote({
      customerId,
      content: content.trim(),
      author: "matchmaker",
    });
    setNotes([note, ...notes]);
    setContent("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Matchmaker Notes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder='e.g. "Customer prefers entrepreneurs."'
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
          <Button variant="gold" onClick={handleAdd}>Add</Button>
        </div>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {notes.length === 0 ? (
            <p className="text-sm text-[#1a2744]/50 text-center py-4">No notes yet</p>
          ) : (
            notes.map((n) => (
              <div key={n.id} className="border-l-2 border-[#c9a227] pl-3 py-1">
                <p className="text-sm text-[#1a2744]">{n.content}</p>
                <p className="text-xs text-[#1a2744]/40 mt-1">
                  {new Date(n.createdAt).toLocaleString()} · {n.author}
                </p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
