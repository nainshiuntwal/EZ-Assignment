export interface TreeNodeType {
  id: string;
  label: string;
  title: string;
  children?: TreeNodeType[];
  isExpanded?: boolean;
}
