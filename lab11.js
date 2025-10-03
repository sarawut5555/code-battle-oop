"use client"

import React from "react";
import Swal from "sweetalert2";

export default  function DeleteBtn( { id, onDelete } ) {

    const handleDelete = async (e) => {
        e.preventDefault(); 

        const confirmDelete = await Swal.fire({
            title: 'คุณแน่ใจหรือไม่?',
            text: "คุณต้องการลบผู้ใช้นี้หรือไม่",
            icon: 'warning',
            reverseButtons: true,
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'ลบ',
            cancelButtonText: 'ยกเลิก',
        });

        if(confirmDelete.isConfirmed) {
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/problems?id=${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            })

            if(res.ok) {
                Swal.fire({
                    title: 'ลบโจทย์สำเร็จ',
                    text: 'โจทย์ถูกลบเรียบร้อยแล้ว',
                    icon: 'success',
                    timer: 1500,
                });
                onDelete(); 
            }
            else {
                Swal.fire({
                    title: 'เกิดข้อผิดพลาด',
                    text: 'ไม่สามารถลบโจทย์ปัญหาได้',
                    icon: 'error',
                });
            }
        }
    }
}