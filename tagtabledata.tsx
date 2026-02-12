"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Tag {
    id: number;
    name: string;
}

export default function TagTableData() {
    const [tags, setTags] = useState<Tag[]>([]);
    const [search, setSearch] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTags();
    }, []);

    const fetchTags = async () => {
        try {
            const result = await axios.get('/api/tag');
            setTags(result.data);
            setIsLoading(false);
        } catch (err) {
            console.error(err);
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this tag?")) return;
        try {
            await axios.delete(`/api/tag/${id}`);
            fetchTags(); 
        } catch (err) {
            alert("Error deleting item");
        }
    }

    const filteredTags = tags.filter(tag => 
        tag.name.toLowerCase().includes(search.toLowerCase())
    );

    if (isLoading) return <div className="text-center py-10"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="w-full">
            {/* Header ส่วนค้นหาและปุ่มสร้าง */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="relative w-full md:w-1/3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search tags..." 
                        className="input input-bordered w-full pl-10 focus:input-primary transition-all"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Link href="/tag/create" className="btn btn-primary shadow-md hover:scale-105 transition-transform text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Create New
                </Link>
            </div>

            {/* ตารางข้อมูล */}
            <div className="overflow-hidden bg-white shadow-xl rounded-2xl border border-gray-100">
                <table className="table w-full">
                    <thead className="bg-gray-50 text-gray-600 font-semibold uppercase text-sm tracking-wider">
                        <tr>
                            <th className="py-4 pl-6">ID</th>
                            <th className="py-4">Tag Name</th>
                            <th className="py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredTags.length > 0 ? (
                            filteredTags.map((tag) => (
                                <tr key={tag.id} className="hover:bg-gray-50 transition-colors duration-200">
                                    <td className="pl-6 font-medium text-gray-500">#{tag.id}</td>
                                    <td className="text-lg font-bold text-gray-800">{tag.name}</td>
                                    <td className="flex justify-center gap-3 py-4">
                                        {/* View Button */}
                                        <Link href={`/tag/view/${tag.id}`} className="btn btn-square btn-sm btn-ghost text-blue-500 hover:bg-blue-100 tooltip" data-tip="View">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </Link>
                                        
                                        {/* Edit Button */}
                                        <Link href={`/tag/edit/${tag.id}`} className="btn btn-square btn-sm btn-ghost text-amber-500 hover:bg-amber-100 tooltip" data-tip="Edit">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                            </svg>
                                        </Link>

                                        {/* Delete Button */}
                                        <button onClick={() => handleDelete(tag.id)} className="btn btn-square btn-sm btn-ghost text-red-500 hover:bg-red-100 tooltip" data-tip="Delete">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className="text-center py-10 text-gray-500">
                                    <div className="flex flex-col items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-300 mb-2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                        </svg>
                                        No Tags Found
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {/* Footer Summary */}
            <div className="mt-4 text-right text-gray-500 text-sm">
                Total Tags: {filteredTags.length}
            </div>
        </div>
    );
}