import React from "react";
import { tBody } from "../../types/orders";
import Link from "next/link";

import style from './Table.module.css'

const TBody = ({
  data,
  firstOrderPage,
  lastOrderPage,
}: {
  data: tBody[];
  firstOrderPage: number;
  lastOrderPage: number;
}) => {
  const tbodyNew = data.slice(firstOrderPage, lastOrderPage);

  if (tbodyNew.length == 0) {
    return (
      <tbody>
        <tr>
          <th colSpan={100}>Invalid Page</th>
        </tr>
      </tbody>
    );
  }

  const tbodyMap = tbodyNew.map((t) => (
    <tr key={t.id}>
      <th>{t.id}</th>
      <th>
        <Link className={style.tbodyLink} href={`/orders/${t.id}`}>{t.name}</Link>
      </th>
      <th>{t.price}</th>
      <th>{t.amount}</th>
      <th>{new Date(t.creationDate).toLocaleDateString()}</th>
      <th>{t.status}</th>
    </tr>
  ));

  return <tbody>{tbodyMap}</tbody>;
};

export default TBody;
