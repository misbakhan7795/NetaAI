export interface Complaint {
  id?: string;

  report: string;

  summary: string;

  category:
    | "Roads"
    | "Water"
    | "Education"
    | "Healthcare"
    | "Electricity"
    | "Sanitation"
    | "Public Safety"
    | "Other";

  priority: "Low" | "Medium" | "High";

  department: string;

  location: string;

  latitude?: number;

  longitude?: number;

  imageUrl?: string;

  citizenName?: string;

  status: "Pending" | "In Progress" | "Resolved";

  createdAt: Date;
}