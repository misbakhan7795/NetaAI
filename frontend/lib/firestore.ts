import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";

import { db } from "./firebase";
import { Complaint } from "@/types/complaint";

const COLLECTION_NAME = "complaints";

export async function addComplaint(
  complaint: Complaint
) {
  await addDoc(
    collection(db, COLLECTION_NAME),
    {
      ...complaint,
      createdAt: Timestamp.fromDate(
        complaint.createdAt
      ),
    }
  );
}

export async function getComplaints() {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt:
      doc.data().createdAt.toDate(),
  })) as Complaint[];
}