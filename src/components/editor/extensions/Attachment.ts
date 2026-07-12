import { Node, mergeAttributes } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    attachment: {
      setAttachment: (attrs: { url: string; name: string; type?: string }) => ReturnType;
    };
  }
}

export const Attachment = Node.create({
  name: "attachment",
  group: "block",
  atom: true,

  addAttributes() {
    return {
      url: { default: null },
      name: { default: null },
      type: { default: null },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-type="attachment"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes, { "data-type": "attachment", class: "attachment-block" })];
  },

  addCommands() {
    return {
      setAttachment:
        (attrs) =>
        ({ commands }) =>
          commands.insertContent({ type: this.name, attrs }),
    };
  },
});
