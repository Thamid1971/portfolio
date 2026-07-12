"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getVideoThumbnail } from "@/lib/oembed";

interface Vlog {
  id: string;
  title: string;
  description: string | null;
  embedUrl: string | null;
  thumbnail: string | null;
  published: boolean;
}

export default function AdminVlogsPage() {
  const [vlogs, setVlogs] = useState<Vlog[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    embedUrl: "",
    thumbnail: "",
    published: false,
  });

  useEffect(() => {
    fetch("/api/vlogs").then((r) => r.json()).then(setVlogs);
  }, []);

  function resetForm() {
    setForm({ title: "", description: "", embedUrl: "", thumbnail: "", published: false });
    setEditing(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const thumbnail = form.thumbnail || (form.embedUrl ? getVideoThumbnail(form.embedUrl) : null);
    const data = { ...form, thumbnail };

    if (editing) {
      const res = await fetch(`/api/vlogs/${editing}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const updated = await res.json();
      setVlogs(vlogs.map((v) => (v.id === editing ? updated : v)));
    } else {
      const res = await fetch("/api/vlogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const created = await res.json();
      setVlogs([created, ...vlogs]);
    }
    resetForm();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this vlog?")) return;
    await fetch(`/api/vlogs/${id}`, { method: "DELETE" });
    setVlogs(vlogs.filter((v) => v.id !== id));
  }

  function startEdit(vlog: Vlog) {
    setEditing(vlog.id);
    setForm({
      title: vlog.title,
      description: vlog.description || "",
      embedUrl: vlog.embedUrl || "",
      thumbnail: vlog.thumbnail || "",
      published: vlog.published,
    });
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Vlogs</h1>
        <Button onClick={resetForm}><Plus className="mr-2 h-4 w-4" /> New Vlog</Button>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{editing ? "Edit Vlog" : "Create Vlog"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Embed URL (YouTube/Vimeo)</Label>
              <Input value={form.embedUrl} onChange={(e) => setForm({ ...form, embedUrl: e.target.value })} placeholder="https://youtube.com/watch?v=..." />
            </div>
            <div className="space-y-2">
              <Label>Thumbnail URL (optional)</Label>
              <Input value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} />
              <Label>Published</Label>
            </div>
            <div className="flex gap-2">
              <Button type="submit">{editing ? "Update" : "Create"}</Button>
              {editing && <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {vlogs.map((vlog) => (
          <Card key={vlog.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <h3 className="font-semibold">{vlog.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {vlog.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => startEdit(vlog)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(vlog.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
