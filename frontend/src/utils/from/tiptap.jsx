import { EditorContent, useEditor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit';
import '../../styles/tiptap.scss'
import { useEffect } from "react";

const Tiptap = ({ setEditorState, editorContent = '' }) => {

    const editor = useEditor({
        content: editorContent,
        extensions: [StarterKit],
        onUpdate: ({ editor }) => {
            setEditorState(editor.getHTML())
        }
    })
    useEffect(() => {
        if (editor && editorContent) {
            editor.commands.setContent(editorContent)
        }
    }, [editor, editorContent])

    return (
        <>
            <div>
                {editor && <BubbleMenu className="bubble-menu" options={{ duration: 100 }} editor={editor}>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        className={editor.isActive('bold') ? 'is-active' : ''}
                    >
                        Bold
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        className={editor.isActive('italic') ? 'is-active' : ''}
                    >
                        Italic
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleStrike().run()}
                        className={editor.isActive('strike') ? 'is-active' : ''}
                    >
                        Strike
                    </button>
                </BubbleMenu>}
            </div>
            <span>
                <EditorContent editor={editor} />
            </span>
        </>
    )
}

export default Tiptap;