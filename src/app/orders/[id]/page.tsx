"use client";

import OrderDetails from "@/components/order/OrderDetails";
import { tBody } from "@/types/orders";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = () => {
  const params = useParams();
  const id = params.id;
  const [data, setData] = useState<tBody[]>([]);

  useEffect(()=>{
     fetch("/api/orders")
    .then((res)=>res.json())
    .then((json)=>{
      setData(json)
    })
  }, [])

  const orderData = data.filter((e)=> e.id == Number(id))

  return <OrderDetails id={String(id)} data={orderData[0]} />;
};

export default Page;
