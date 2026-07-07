import { CitizenRequest } from "@/types/request";

export const requests: CitizenRequest[] = [
  {
    id: "REQ001",
    citizenName: "Anonymous",
    ward: "Ward 14",
    category: "Education",
    title: "Need additional classrooms",
    description:
      "The government school is overcrowded with more than 900 students sharing only 8 classrooms.",
    latitude: 12.9716,
    longitude: 77.5946,
    status: "Pending",
    createdAt: "2026-07-07",
  },
  {
    id: "REQ002",
    citizenName: "Anonymous",
    ward: "Ward 8",
    category: "Water",
    title: "Frequent water shortages",
    description:
      "Residents have reported irregular drinking water supply over the past two months.",
    latitude: 12.964,
    longitude: 77.61,
    status: "Pending",
    createdAt: "2026-07-07",
  },
];