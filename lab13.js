import { connectMongoDB } from '@/lib/mongodb';
import Problem from '@/models/problem';
import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from '../auth/[...nextauth]/route';

