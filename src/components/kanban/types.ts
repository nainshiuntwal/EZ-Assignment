export type CardType = {
  id: string;
  title: string;
};

export type BoardType = {
  [column: string]: CardType[];
};