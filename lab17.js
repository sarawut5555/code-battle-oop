import { connectMongoDB } from "@/lib/mongodb";
import User from "@/models/user";
import { NextResponse } from "next/server";
import mongoose from 'mongoose'; 

export async function GET(req, { params }) {
    const { id } = params;
}
