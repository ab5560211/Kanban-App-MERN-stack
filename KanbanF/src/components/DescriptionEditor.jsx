import React, { useEffect, useState, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";

import { FaBold, FaItalic, FaLink, FaUnderline, FaStrikethrough } from "react-icons/fa";

const DescriptionEditor = ({ value, onChange }) => {
    const editorRef = useRef(null);
//   const [_, forceUpdate] = useState(0);

  const editor = useEditor({
  onCreate({ editor }) {
    editorRef.current = editor;
  },
    extensions: [
      StarterKit.configure({
        bulletList: false,
        orderedList: false,
      }),

      Underline,

      Link.configure({
        openOnClick: false,
      }),

      Placeholder.configure({
         placeholder: ({ node }) => {
    return "Write your gig description...";
  },
      }),
    ],

    content: value || "",

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    //   forceUpdate((v) => v + 1);
    },
  });

  useEffect(() => {
  if (!editor) return;

  if (value !== editor.getHTML()) {
    editor.commands.setContent(value || "");
  }
}, [value, editor]);

//   useEffect(() => {
//     if (!editor) return;

//     const update = () => forceUpdate((v) => v + 1);

//     editor.on("selectionUpdate", update);
//     editor.on("transaction", update);

//     return () => {
//       editor.off("selectionUpdate", update);
//       editor.off("transaction", update);
//     };
//   }, [editor]);

  if (!editor) return null;

  const setLink = () => {
    const url = prompt("Enter URL");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const btnClass = (active) =>
    `p-2 rounded transition-all ${
      active ? "bg-white text-black" : "hover:bg-gray-900"
    }`;

  return (
    <div className="border rounded-md overflow-hidden bg-zinc-950/60 text-white">

      {/* TOOLBAR */}
      <div className="flex items-center gap-2 p-2 border-b bg-black/90">

        {/* Bold */}
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btnClass(editor.isActive("bold"))}
        >
          <FaBold />
        </button>

        {/* Italic */}
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btnClass(editor.isActive("italic"))}
        >
          <FaItalic />
        </button>

        {/* Underline */}
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={btnClass(editor.isActive("underline"))}
        >
          <FaUnderline />
        </button>

        {/* Strike-through (deleted text) */}
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={btnClass(editor.isActive("strike"))}
        >
          <FaStrikethrough />
        </button>

        {/* Link */}
        <button
          onClick={setLink}
          className={btnClass(editor.isActive("link"))}
        >
          <FaLink />
        </button>

      </div>

      {/* EDITOR */}
      <div className="p-3 min-h-[250px] max-h-[350px] overflow-y-auto">
        <EditorContent editor={editor} />
      </div>

      {/* CLEAN STYLES */}
      <style>
        {`
          .ProseMirror {
            outline: none;
          }
            .ProseMirror p.is-editor-empty:first-child::before {
  content: attr(data-placeholder);
  float: left;
  color: #888;
  pointer-events: none;
  height: 0;
}
        `}
      </style>

    </div>
  );
};

export default DescriptionEditor;