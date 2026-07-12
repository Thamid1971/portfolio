"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Skill {
  id: string;
  name: string;
  category: string | null;
  icon: string | null;
  level: number;
  order: number;
  visible: boolean;
}

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", category: "", icon: "", level: 80, order: 0, visible: true });

  useEffect(() => {
    fetch("/api/skills").then((r) => r.json()).then(setSkills);
  }, []);

  function resetForm() {
    setForm({ name: "", category: "", icon: "", level: 80, order: 0, visible: true });
    setEditing(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      const res = await fetch(`/api/skills/${editing}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const updated = await res.json();
      setSkills(skills.map((s) => (s.id === editing ? updated : s)));
    } else {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const created = await res.json();
      setSkills([...skills, created]);
    }
    resetForm();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this skill?")) return;
    await fetch(`/api/skills/${id}`, { method: "DELETE" });
    setSkills(skills.filter((s) => s.id !== id));
  }

  function startEdit(skill: Skill) {
    setEditing(skill.id);
    setForm({
      name: skill.name,
      category: skill.category || "",
      icon: skill.icon || "",
      level: skill.level,
      order: skill.order,
      visible: skill.visible,
    });
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Skills</h1>
        <Button onClick={resetForm}><Plus className="mr-2 h-4 w-4" /> New Skill</Button>
      </div>

      <Card className="mb-8">
        <CardHeader><CardTitle>{editing ? "Edit Skill" : "Create Skill"}</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Icon (emoji)</Label>
              <Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="⚛️" />
            </div>
            <div className="space-y-2">
              <Label>Level (0-100)</Label>
              <Input type="number" min={0} max={100} value={form.level} onChange={(e) => setForm({ ...form, level: parseInt(e.target.value) })} />
            </div>
            <div className="space-y-2">
              <Label>Order</Label>
              <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) })} />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.visible} onCheckedChange={(v) => setForm({ ...form, visible: v })} />
              <Label>Visible</Label>
            </div>
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit">{editing ? "Update" : "Create"}</Button>
              {editing && <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {skills.map((skill) => (
          <Card key={skill.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">{skill.icon}</span>
                <div>
                  <h3 className="font-semibold">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">{skill.category} · {skill.level}%</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => startEdit(skill)}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(skill.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
