import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import KanbanCard from "./KanbanCard";
import type { BoardType, CardType } from "./KanbanBoard";

const colors: Record<string, string> = {
  Todo: "bg-blue-500",
  "In Progress": "bg-orange-500",
  Done: "bg-green-500",
};

interface Props {
  title: string;
  cards: CardType[];
  board: BoardType;
  setBoard: React.Dispatch<React.SetStateAction<BoardType>>;
}

export default function KanbanColumn({ title, cards, board, setBoard }: Props) {
  const { setNodeRef } = useDroppable({ id: title });

  const addCard = () => {
    const text = prompt("Card title");
    if (!text) return;

    setBoard({
      ...board,
      [title]: [...cards, { id: Date.now().toString(), title: text }],
    });
  };

  return (
    <div ref={setNodeRef} className="w-72 bg-gray-100 rounded shadow">
      <div
        className={`${colors[title]} text-white px-4 py-2 rounded-t flex justify-between`}
      >
        <span className="font-semibold">
          {title} <span className="opacity-80">{cards.length}</span>
        </span>
        <button onClick={addCard}>＋</button>
      </div>

      <button onClick={addCard} className="text-sm px-4 py-2 text-gray-600">
        + Add Card
      </button>

      <SortableContext
        items={cards.map((c) => `${title}:${c.id}`)}
        strategy={verticalListSortingStrategy}
      >
        <div className="px-3 pb-4 min-h-10">
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              column={title}
              board={board}
              setBoard={setBoard}
            />
          ))}

          {cards.length === 0 && <div className="h-8 opacity-0">drop here</div>}
        </div>
      </SortableContext>
    </div>
  );
}