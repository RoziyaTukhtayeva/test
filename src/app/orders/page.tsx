"use client"

import Table from "@/components/Table/Table";
import { tBody } from "@/types/orders";
import React, { useEffect, useState } from "react";

const Orders = () => {
  const [data, setData] = useState<tBody[]>([])

  useEffect(()=>{
    fetch("/api/orders")
    .then((res)=>res.json())
    .then((json)=>{
      setData(json)
    })
  }, [])
 



  return (
    <div>
      <Table data={data} />
    </div>
  );
};

export default Orders;
