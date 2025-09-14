export interface Item {
  id: string;
  text: string;
  done: boolean;
}

export interface List {
  id: string;
  categoryId: string;
  title: string;
  items: Item[];
}

export interface Category {
  id: string;
  name: string;
}
