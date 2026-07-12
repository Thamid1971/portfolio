"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import { Embed } from "./extensions/Embed";
import { Attachment } from "./extensions/Attachment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading2,
  Code,
  Link as LinkIcon,
  Video,
  Paperclip,
  ImageIcon,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface TiptapEditorProps {
  content?: Record<string, unknown>;
  onChange?: (content: Record<string, unknown>) => void;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const [embedUrl, setEmbedUrl] = useState("");
  const [showEmbedInput, setShowEmbedInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Start writing your post..." }),
      Link.configure({ openOnClick: false }),
      Image,
      Embed,
      Attachment,
    ],
    content: content || { type: "doc", content: [] },
    onUpdate: ({ editor }) => {
      onChange?.(editor.getJSON() as Record<string, unknown>);
    },
    editorProps: {
      attributes: {
        class: "prose-custom min-h-[300px] p-4 focus:outline-none",
      },
    },
  });

  const addEmbed = useCallback(async () => {
    if (!editor || !embedUrl) return;
    try {
      const res = await fetch(`/api/oembed?url=${encodeURIComponent(embedUrl)}`);
      const data = await res.json();
      editor.chain().focus().setEmbed({
        url: embedUrl,
        html: data.html,
        provider: data.provider,
      }).run();
      setEmbedUrl("");
      setShowEmbedInput(false);
    } catch {
      editor.chain().focus().setEmbed({ url: embedUrl }).run();
      setEmbedUrl("");
      setShowEmbedInput(false);
    }
  }, [editor, embedUrl]);

  const handleFileUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!editor || !e.target.files?.[0]) return;
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();

        if (file.type.startsWith("image/")) {
          editor.chain().focus().setImage({ src: data.url, alt: file.name }).run();
        } else {
          editor.chain().focus().setAttachment({
            url: data.url,
            name: data.name,
            type: data.type,
          }).run();
        }
      } catch {
        // upload failed silently
      }
      e.target.value = "";
    },
    [editor]
  );

  if (!editor) return null;

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex flex-wrap gap-1 border-b border-border p-2">
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
          <Code className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => {
            const url = window.prompt("Enter URL");
            if (url) editor.chain().focus().setLink({ href: url }).run();
          }}
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => setShowEmbedInput(!showEmbedInput)}>
          <Video className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
          <Paperclip className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
          <ImageIcon className="h-4 w-4" />
        </Button>
        <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileUpload} />
      </div>

      {showEmbedInput && (
        <div className="flex gap-2 border-b border-border p-3">
          <Input
            placeholder="Paste YouTube, Vimeo, or any URL to embed..."
            value={embedUrl}
            onChange={(e) => setEmbedUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEmbed()}
          />
          <Button type="button" onClick={addEmbed} size="sm">
            Embed
          </Button>
        </div>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}
