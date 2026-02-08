
import TreeView from "./components/tree/TreeView";
import KanbanBoard from "./components/kanban/KanbanBoard";
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Page Heading */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        Frontend Assignment
      </h1>

      {/* Tree View Section */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-3">
          Tree View Component
        </h2>
        <TreeView />
      </div>

      {/* Kanban Board Section */}
      <div>
        <h2 className="text-xl font-semibold mb-3">
          Kanban Board
        </h2>
        <KanbanBoard />
      </div>

    </div>
  );
}
