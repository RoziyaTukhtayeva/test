"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { tBody } from "@/types/orders";
import Pagination from "./Pagination";
import THead from "./THead";
import TBody from "./TBody";
import TFoot from "./TFoot";

import style from "./Table.module.css";
import { filterByStatus, sortByPrice } from "@/lib/utilities";

const Table = ({ data }: { data: tBody[] }) => {
  const params = useSearchParams();
  const urlStatus = params.get("status") ?? "";

  const [sort, setSort] = useState<boolean | null>(false);
  const [priceSort, setPriceSort] = useState<boolean | null>(null);
  const [dateSort, setDateSort] = useState<boolean | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>(urlStatus);

  const searchParams1 = useSearchParams();
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(
    searchParams1.get("page") ? Number(searchParams1.get("page")) : 1,
  );

  const lastOrderPage = currentPage * itemsPerPage;
  const firstOrderPage = lastOrderPage - itemsPerPage;

  useEffect(() => {
    setStatusFilter(urlStatus);
  }, [urlStatus]);

  const filteredData = useMemo(() => {
    let result = [...data];

    result = filterByStatus(result, statusFilter);
    if (sort) {
      setDateSort(null);
      sortByPrice(result, priceSort);
    } else {
      setPriceSort(null);
      if (dateSort != null) {
        result.sort((a, b) => {
          const aTime =
            a.creationDate instanceof Date
              ? a.creationDate.getTime()
              : new Date(a.creationDate).getTime();

          const bTime =
            b.creationDate instanceof Date
              ? b.creationDate.getTime()
              : new Date(b.creationDate).getTime();

          return dateSort ? aTime - bTime : bTime - aTime;
        });
      }
    }
    return result;
  }, [priceSort, dateSort, setDateSort, statusFilter, sort, data]);
  const total = filteredData.reduce((sum, item) => {
    return sum + item.price * item.amount;
  }, 0);
  return (
    <div className={style.body}>
      <h1>Orders </h1>

      <div className={style.scroll}>
        <table>
          <THead statusFilter={statusFilter}
            setDateSort={setDateSort}
            dateSort={dateSort}
            setSort={setSort}
            setPriceSort={setPriceSort}
            priceSort={priceSort}
            setStatusFilter={setStatusFilter}
          />

          <TBody
            data={filteredData}
            lastOrderPage={lastOrderPage}
            firstOrderPage={firstOrderPage}
          />
          <TFoot total={total} />
        </table>
      </div>

      <Pagination
        totalItems={filteredData.length}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
      />
    </div>
  );
};

export default Table;
