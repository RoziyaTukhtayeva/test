import { Dispatch, SetStateAction } from "react";

export type tBody = {
  id: number;
  name: string;
  price: number;
  amount: number;
  status: string;
  creationDate: Date;
};

export type THeadT = {
  setSort: Dispatch<SetStateAction<boolean | null>>;
  setPriceSort: Dispatch<SetStateAction<boolean | null>>;
  priceSort: boolean | null;
  setDateSort: Dispatch<SetStateAction<boolean | null>>;
  dateSort: boolean | null;
  setStatusFilter: Dispatch<SetStateAction<string>>;
  statusFilter: string;
};

export type handleSortT = {
  bool: boolean;
  mySetSort: Dispatch<SetStateAction<boolean | null>>;
  sort: boolean | null;
};
