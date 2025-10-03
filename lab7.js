"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DeleteBtn from './deletebtn';
import Swal from 'sweetalert2';

export default function ProblemsPage() {
  const { data: session, status } = useSession();
  const [problems, setProblems] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [score, setScore] = useState("");
  const [testcases, setTestcases] = useState([{ input: "", output: "" }]);
  const [editId, setEditId] = useState(null);

  const router = useRouter();
}