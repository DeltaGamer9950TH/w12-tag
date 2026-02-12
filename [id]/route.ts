// src/app/api/tag/[id]/route.ts

import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// แนะนำให้ใช้ global prisma เพื่อป้องกัน "Too many connections" ใน dev mode
const prisma = new PrismaClient();

interface RouteParams {
  params: { id: string };
}

// 1. GET: ดึงข้อมูลรายตัว
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const id = Number(params.id);
    if (isNaN(id)) return NextResponse.json({ error: "ID ต้องเป็นตัวเลข" }, { status: 400 });
    
    const tag = await prisma.tag.findUnique({ where: { id } });
    if (!tag) return NextResponse.json({ error: "ไม่พบข้อมูล" }, { status: 404 });
    
    return NextResponse.json(tag);
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

// 2. PUT: แก้ไขข้อมูล
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const id = Number(params.id);
    const body = await request.json();
    
    const updatedTag = await prisma.tag.update({
      where: { id },
      data: { name: body.name },
    });
    return NextResponse.json(updatedTag);
  } catch (error) {
    // ถ้าหา ID ไม่เจอ Prisma จะพ่น Error ออกมา
    return NextResponse.json({ error: "แก้ไขไม่สำเร็จ หรือไม่พบ ID นี้" }, { status: 500 });
  }
}

// 3. DELETE: ลบข้อมูล
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const id = Number(params.id);
    if (isNaN(id)) return NextResponse.json({ error: "ID ไม่ถูกต้อง" }, { status: 400 });

    await prisma.tag.delete({
      where: { id },
    });
    return NextResponse.json({ message: "ลบสำเร็จ" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: "ลบไม่สำเร็จ (อาจไม่มี ID นี้ในระบบ)" }, { status: 500 });
  }
}