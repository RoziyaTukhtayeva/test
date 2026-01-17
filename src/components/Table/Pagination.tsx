import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Dispatch, SetStateAction } from "react";

import style from "./Table.module.css";

type PaginationT = {
  totalItems: number;
  itemsPerPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  currentPage: number;
};

const Pagination = ({
  totalItems,
  itemsPerPage,
  setCurrentPage,
  currentPage,
}: PaginationT) => {
  const searchParams = useSearchParams();
  const pages = [];
  for (let i = 1; i < Math.ceil(totalItems / itemsPerPage); i++) {
    pages.push(i);
  }

  return (
    <div className={style.pagination}>
      {pages.map((page, i) => {
        const p = i + 1;
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(p));
        return (
          <Link
            key={p}
            href={`?${params.toString()}`}
            onClick={() => setCurrentPage(p)}
            className={style.link}

            style={{
                background: page == currentPage ? "gold" : "transparent",
                color: page == currentPage ? "white" : "black"
            }}
          >
            {page}
          </Link>
        );
      })}
    </div>
  );
};

export default Pagination;
