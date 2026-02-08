import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import type { BoardType, CardType } from "./types"; 
import { RiDeleteBin5Fill } from "react-icons/ri";

interface Props {
  card: CardType;
  column: string;
  board: BoardType;
  setBoard: React.Dispatch<React.SetStateAction<BoardType>>;
}

export default function KanbanCard({ card, column, board, setBoard }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `${column}:${card.id}`, 
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1, 
  };

  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(card.title);

  const save = () => {
    card.title = text;
    setEdit(false);
    setBoard({ ...board });
  };

  const remove = () => {
    if (!confirm("Delete this card?")) return;
    setBoard({
      ...board,
      [column]: board[column].filter((c) => c.id !== card.id),
    });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white rounded shadow-sm mb-3 flex cursor-move"
    >
      <div className="w-1 bg-yellow-400 rounded-l" />

      <div className="p-3 flex-1">
        {edit ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            autoFocus
            className="border text-sm px-1 w-full"
          />
        ) : (
          <p
            onDoubleClick={() => setEdit(true)}
            className="text-sm cursor-pointer"
          >
            {card.title}
          </p>
        )}

        <div className="mt-2 h-2 w-10 bg-gray-200 rounded" />
      </div>

      <button onClick={remove} className="text-red-500 px-2 hover:text-red-600">
        <RiDeleteBin5Fill />
      </button>
    </div>
  );
}