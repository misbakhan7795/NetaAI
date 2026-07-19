"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import { db } from "@/lib/firebase";
import { Complaint } from "@/types/complaint";

export function useComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "complaints"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data: Complaint[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Complaint, "id" | "createdAt">),
          createdAt: doc.data().createdAt.toDate(),
        }));

        setComplaints(data);
        setLoading(false);
      },
      (error) => {
        console.error("Realtime listener error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return {
    complaints,
    loading,
  };
}