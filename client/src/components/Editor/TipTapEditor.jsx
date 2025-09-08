import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import {TextStyle} from "@tiptap/extension-text-style";
import Heading from "@tiptap/extension-heading";
import TextAlign from "@tiptap/extension-text-align";

import "./editor.css";

const TiptapEditor = ({value,onChange}) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }),
      TextStyle,
      Heading.configure({ levels: [1, 2, 3] }),
      TextAlign.configure({
        types: ["heading", "paragraph"], // allow align on these
      }),
    ],
    content: "<p>Start typing here...</p>",
  });

  useEffect(()=>{

    if (!editor) {
      return;
    }

      editor.on("update", ()=>{
        const html = editor.getHTML();
        onChange(html);
      });

  },[editor, onchange]);

  if(!editor){
    return null;
  }

  return (
    <div className="editor-container">
      {/* Toolbar */}
      <div className="toolbar">
        {/* Headings Dropdown */}
        <select
          onChange={(e) => {
            const level = e.target.value;
            if (level === "normal") {
              editor.chain().focus().setParagraph().run();
            } else {
              editor.chain().focus().toggleHeading({ level: parseInt(level) }).run();
            }
          }}
          defaultValue="normal"
        >
          <option value="1">Heading 1</option>
          <option value="2">Heading 2</option>
          <option value="3">Heading 3</option>
          <option value="normal">Normal</option>
        </select>

        {/* Text Styles */}
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive("bold") ? "active" : ""}><b>B</b></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive("italic") ? "active" : ""}><i>I</i></button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={editor.isActive("underline") ? "active" : ""}><u>U</u></button>

        {/* Lists */}
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={editor.isActive("bulletList") ? "active" : ""}>• List</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={editor.isActive("orderedList") ? "active" : ""}>1. List</button>

        {/* Link */}
        <button type="button"
          onClick={() => {
            const url = prompt("Enter a link:");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
        >
          🔗
        </button>

        {/* Alignment */}
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("left").run()} className={editor.isActive({ textAlign: "left" }) ? "active" : ""}>⬅</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("center").run()} className={editor.isActive({ textAlign: "center" }) ? "active" : ""}>↔</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("right").run()} className={editor.isActive({ textAlign: "right" }) ? "active" : ""}>➡</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("justify").run()} className={editor.isActive({ textAlign: "justify" }) ? "active" : ""}>☰</button>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} className="editor" />
    </div>
  );
};

export default TiptapEditor;
