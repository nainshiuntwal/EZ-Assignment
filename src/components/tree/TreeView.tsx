import { useState } from "react";
import type { TreeNodeType } from "./treeTypes";
import TreeNode from "./TreeNode";

const initialTree: TreeNodeType[] = [
  {
    id: "1",
    label: "A",
    title: "Level A",
    isExpanded: true,
    children: [
      {
        id: "2",
        label: "B",
        title: "Level A",
        isExpanded: true,
        children: [
          {
            id: "3",
            label: "C",
            title: "Level A",
            children: [
              {
                id: "4",
                label: "D",
                title: "Level A",
              },
            ],
          },
          { id: "5", label: "C", title: "Level A" },
          { id: "6", label: "C", title: "Level A" },
        ],
      },
      { id: "7", label: "B", title: "Level A" },
    ],
  },
];

export default function TreeView() {
  const [tree, setTree] = useState<TreeNodeType[]>(initialTree);

  return (
    <div className="bg-white p-6 rounded shadow max-w-lg">
      {tree.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          level={0}
          tree={tree}
          setTree={setTree}
        />
      ))}
    </div>
  );
}