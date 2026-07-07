import { Building2, Droplets, School } from "lucide-react";

export const recommendations = [
  {
    id: 1,
    title: "Government School Infrastructure Upgrade",
    ward: "Ward 14",
    priority: "High",
    confidence: "96%",
    impact: "2,430 Citizens",
    budget: "₹1.8 Cr",
    icon: School,
    summary:
      "Citizen requests related to classroom shortages have increased by 41%. Enrollment projections indicate the existing infrastructure will exceed capacity before the next academic year.",
  },
  {
    id: 2,
    title: "Drinking Water Pipeline Expansion",
    ward: "Ward 8",
    priority: "Medium",
    confidence: "91%",
    impact: "1,820 Citizens",
    budget: "₹95 Lakhs",
    icon: Droplets,
    summary:
      "Recurring complaints about water shortages have been reported across three localities during peak summer months.",
  },
  {
    id: 3,
    title: "Primary Health Centre Equipment Upgrade",
    ward: "Ward 21",
    priority: "High",
    confidence: "94%",
    impact: "4,120 Citizens",
    budget: "₹2.4 Cr",
    icon: Building2,
    summary:
      "Healthcare demand has increased significantly while diagnostic capacity remains limited across nearby PHCs.",
  },
];