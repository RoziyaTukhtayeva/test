import { handleSortT, THeadT } from "@/types/orders";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const THead = ({
  setSort,
  setPriceSort,
  priceSort,
  dateSort,
  setDateSort,
  setStatusFilter,
  statusFilter
}: THeadT) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSort = ({ bool, mySetSort, sort }: handleSortT) => {
    setSort(bool);
    if (sort == null) mySetSort(true);
    else if (sort == true) mySetSort(false);
    else mySetSort(null);
  };

  const handleChange = (event: { target: { value: string } }) => {
    const value = event.target.value;
    setStatusFilter(value);

    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("status", value);
    else params.delete("status");

    router.replace(`?${params.toString()}`);

    if (value == "") params.delete("status");
    else params.set("status", value);
    window.history.replaceState({}, "", "?" + params.toString());
  };

  return (
    <thead>
      <tr>
        <th>Id</th>
        <th>Name</th>
        <th>Price</th>
        <th
          onClick={() =>
            handleSort({ bool: true, sort: priceSort, mySetSort: setPriceSort })
          }
        >
          Amount
          {priceSort == null ? "↕️" : priceSort ? "⬆" : "⬇︎"}
        </th>
        <th
          onClick={() =>
            handleSort({ bool: false, sort: dateSort, mySetSort: setDateSort })
          }
        >
          Date
          {dateSort == null ? "↕️" : dateSort ? "⬆" : "⬇︎"}
        </th>
        <th>
          Status
          <select value={statusFilter} onChange={handleChange}>
            <option value="">All</option>
            <option value="Done">Done</option>
            <option value="Pending">Pending</option>
          </select>
        </th>
      </tr>
    </thead>
  );
};

export default THead;
