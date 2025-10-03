import { connectMongoDB } from "@/lib/mongodb";
import Problem from "@/models/problem";
import { NextResponse } from "next/server";
import mongoose from 'mongoose'; 

export async function GET(req, { params }) {
    const { id } = params;
}