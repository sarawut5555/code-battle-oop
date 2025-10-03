import { connectMongoDB } from '@/lib/mongodb';
import User from '@/models/user';
import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from '../auth/[...nextauth]/route';