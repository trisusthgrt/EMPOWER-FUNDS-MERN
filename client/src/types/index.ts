export interface UserType {
  _id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignType {
  _id: string;
  name: string;
  description: string;
  images: string[];
  category: string;
  targetAmount: number;
  collectedAmount: number;
  organizer: string;
  isActive: boolean;
  showDonarsInCampaignPage: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface DonationType {
  _id: string;
  amount: number;
  message: string;
  campaign: CampaignType;
  user: UserType;
  paymentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CampaignPayload {
  name: string;
  description: string;
  organizer: string;
  targetAmount: number | string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  images: string[];
  category: string;
  showDonarsInCampaignPage?: boolean;
}

export interface AdminReports {
  totalUsers: number;
  totalCampaigns: number;
  totalDonations: number;
  totalAmount: number;
  lastFiveDonations: DonationType[];
}

export interface UserReports {
  totalDonations: number;
  totalAmount: number;
  lastFiveDonations: DonationType[];
}
