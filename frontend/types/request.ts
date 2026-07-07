export interface CitizenRequest {
  id: string;
  citizenName: string;
  ward: string;
  category: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  status: "Pending" | "Reviewed" | "Approved";
  createdAt: string;
}