import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import KanbanColumn from "./KanbanColumn";

export type CardType = { id: string; title: string };
export type BoardType = { [key: string]: CardType[] };

const initialBoard: BoardType = {
  Todo: [
    { id: "1", title: "Create initial project plan" },
    { id: "2", title: "Design landing page" },
    { id: "3", title: "Review codebase structure" },
  ],
  "In Progress": [
    { id: "4", title: "Implement authentication" },
    { id: "5", title: "Set up database schema" },
    { id: "6", title: "Fix navbar bugs" },
  ],
  Done: [
    { id: "7", title: "Organize project repository" },
    { id: "8", title: "Write API documentation" },
  ],
};

export default function KanbanBoard() {
  const [board, setBoard] = useState<BoardType>(initialBoard);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();

    const [fromCol] = activeId.split(":");
    const [toCol] = overId.split(":");

    if (fromCol !== toCol) return;

    const oldIndex = board[fromCol].findIndex(
      (c) => `${fromCol}:${c.id}` === activeId
    );
    const newIndex = board[toCol].findIndex(
      (c) => `${toCol}:${c.id}` === overId
    );

    if (oldIndex === -1 || newIndex === -1) return;

    setBoard({
      ...board,
      [fromCol]: arrayMove(board[fromCol], oldIndex, newIndex),
    });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="flex gap-6">
        {Object.entries(board).map(([title, cards]) => (
          <SortableContext
            key={title}
            items={cards.map((c) => `${title}:${c.id}`)}
            strategy={verticalListSortingStrategy}
          >
            <KanbanColumn
              title={title}
              cards={cards}
              board={board}
              setBoard={setBoard}
            />
          </SortableContext>
        ))}
      </div>
    </DndContext>
  );
}