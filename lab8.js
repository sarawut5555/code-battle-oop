"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DeleteBtn from './deletebtn';
import Swal from 'sweetalert2';

const TH_CLASSES = "py-3 px-2 md:px-4 border border-gray-50 text-xs md:text-sm font-semibold text-gray-600 uppercase";
const HEADER_CLASS = "py-3 px-2 md:px-4 border border-gray-100 text-xs md:text-sm text-gray-700";

export default function ManageUserPage() {
    const { data: session, status } = useSession();
    const [users, setUsers] = useState([]);
    const [isModalOpen, setModalOpen] = useState(false);
    const [role, setRole] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [editId, setEditId] = useState(null);

    const router = useRouter();
}