"use client";

import React from 'react';
import Link from 'next/link';
// เรียกใช้ตารางจากไฟล์ components (เช็คชื่อไฟล์ให้ตรงนะครับ)
import TagTable from '@/components/tagtable'; 

export default function TagPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      
      {/* ✅ จุดแก้ความกว้าง: max-w-5xl บีบไม่ให้เกิน 1024px, mx-auto จัดกึ่งกลาง */}
      <div className="container mx-auto px-4 max-w-5xl">
        
        <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Tag Management</h1>
                    <p className="text-gray-500 text-sm">จัดการข้อมูล Tag ในระบบ</p>
                </div>
                {/* ปุ่ม Create ย้ายมาไว้ตรงนี้ให้ดูสวยงาม */}
                <Link href="/tag/create" className="btn btn-primary text-white shadow-md">
                    + Create New
                </Link>
            </div>

            {/* วางตาราง TagTable ตรงนี้ */}
            <TagTable />
            
        </div>
      </div>
    </div>
  );
}