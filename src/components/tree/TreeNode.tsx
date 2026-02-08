import { useState } from "react";
import type { TreeNodeType } from "./treeTypes";

interface Props {
  node: TreeNodeType;
  level: number;
  tree: TreeNodeType[];
  setTree: React.Dispatch<React.SetStateAction<TreeNodeType[]>>;
}

export default function TreeNode({
  node,
  level,
  tree,
  setTree,
}: Props) {
  const [edit, setEdit] = useState(false);
  const [value, setValue] = useState(node.title);

  const toggle = () => {
    node.isExpanded = !node.isExpanded;
    setTree([...tree]);
  };

  const addChild = () => {
    node.children = node.children || [];
    node.children.push({
      id: Date.now().toString(),
      label: "N",
      title: "New Level",
    });
    node.isExpanded = true;
    setTree([...tree]);
  };

  const deleteNode = (nodes: TreeNodeType[]): TreeNodeType[] =>
    nodes.filter((n) => {
      if (n.id === node.id) return false;
      if (n.children) n.children = deleteNode(n.children);
      return true;
    });

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm("Delete this node?")) {
      setTree(deleteNode(tree));
    }
  };

  const save = () => {
    node.title = value;
    setEdit(false);
    setTree([...tree]);
  };

  return (
    <div className="relative">
      {level !== 0 && (
        <div className="absolute left-4 top-0 h-full border-l-2 border-dashed border-gray-300" />
      )}

      <div
        onContextMenu={handleRightClick}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Delete") {
            if (confirm("Delete this node?")) {
              setTree(deleteNode(tree));
            }
          }
        }}
        className="flex items-center gap-3 mb-4 focus:outline-none"
        style={{ marginLeft: level * 32 }}
      >
        {node.children && (
          <button onClick={toggle} className="text-gray-400 text-xs">
            {node.isExpanded ? "−" : "+"}
          </button>
        )}

        <div className="w-8 h-8 rounded-full bg-green-400 text-white flex items-center justify-center font-bold">
          {node.label}
        </div>

        <div className="flex items-center gap-2 bg-white border rounded px-3 py-1 shadow-sm">
          {edit ? (
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={save}
              className="border px-1 text-sm"
              autoFocus
            />
          ) : (
            <span
              onDoubleClick={() => setEdit(true)}
              className="text-sm cursor-pointer"
            >
              {node.title}
            </span>
          )}

          <button
            onClick={addChild}
            className="border px-1 rounded hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>

      {node.isExpanded &&
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            level={level + 1}
            tree={tree}
            setTree={setTree}
          />
        ))}
    </div>
  );
}