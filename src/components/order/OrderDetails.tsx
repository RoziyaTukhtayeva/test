"use client";

import React, { useEffect, useState } from "react";
import style from "./OrderDetails.module.css";
import { tBody } from "@/types/orders";

const OrderDetails = ({ id, data }: { id: string; data: tBody }) => {
  const [isDone, setIsDone] = useState<boolean>(
    
  );

  useEffect(() => {
    if (data) setIsDone(data?.status == "Done" ? true : false,);
  }, [data]);

  
  const handleClick = async () => {
    setIsDone((prev) => !prev);
    const res = await fetch(`/api/orders/${id}/`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ status: isDone == false ? "Done" : "Pending" }),
    });
    console.log(isDone);
  };
  return (
    <div className={style.body}>
      <h1>Id: {id}</h1>
      <h1>Name: {data?.name}</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde recusandae
        minus nobis at dolorem molestiae mollitia fuga necessitatibus officiis
        expedita!
      </p>

      <div>
        <p>Price:</p>
        <p>{data?.price}</p>
      </div>
      <div>
        <p>Amount:</p>
        <p>{data?.amount}</p>
      </div>
      <div>
        <p>Total:</p>
        <p>{data?.amount * data?.price}</p>
      </div>
      <div>
        <p>Date:</p>
        <p>{String(data?.creationDate).slice(0, 10)}</p>
      </div>
      <div>
        <p>Status:</p>
        <button
          onClick={handleClick}
          style={{
            background: isDone ? "green" : "orange",
            color: "white",
          }}
        >
          {isDone ? "Done" : "Pending"}
        </button>
      </div>
    </div>
  );
};

export default OrderDetails;
