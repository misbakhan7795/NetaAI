export interface Complaint {
  id?: string;

  title: string;

  description: string;

  category:
    | "Roads"
    | "Water"
    | "Education"
    | "Healthcare"
    | "Electricity"
    | "Sanitation"
    | "Other";

  ward: string;

  priority: "Low" | "Medium" | "High";

  citizenName?: string;

  imageUrl?: string;

  status: "Pending" | "In Progress" | "Resolved";

  createdAt: Date;
}