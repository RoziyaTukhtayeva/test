import { NextRequest, NextResponse } from "next/server";
import { orders } from "../store";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const { id } = params;
  const order = orders.find((o) => o.id == Number(id));

  if (!order)
    return NextResponse.json({ error: "Order not found" }, { status: 404 });

  const body = await req.json();
  if (body.status) order.status = body.status;

  return NextResponse.json(order);
}
