import { NextResponse } from "next/server";
import { orders } from "./store";


export async function GET() {
    return NextResponse.json(orders)
}