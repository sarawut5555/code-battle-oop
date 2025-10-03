"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";

export default function ChooseModePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login"); 
    } 
    if (status === "authenticated") {
        if (session?.user?.role === "admin") {
            router.push("/admin/chooseMode");
        }
        else {
            router.push("/");
        }
    } 
    }, [status, session, router]);
}