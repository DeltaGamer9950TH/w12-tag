import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 1. GET: ดึงข้อมูล Tag ทั้งหมด (สำหรับตาราง)
export async function GET() {
  try {
    const tags = await prisma.tag.findMany({
      orderBy: { id: 'desc' } // เรียงจากใหม่ไปเก่า
    });
    return NextResponse.json(tags);
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching tags' }, { status: 500 });
  }
}

// 2. POST: สร้าง Tag ใหม่ (สำหรับปุ่ม Create)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // สร้างลง Database
    const newTag = await prisma.tag.create({
      data: {
        name: body.name,
      },
    });

    return NextResponse.json(newTag);
  } catch (error) {
    return NextResponse.json({ error: 'Error creating tag' }, { status: 500 });
  }
}