export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "appetizers" | "soups" | "mains" | "kebabs" | "bakery" | "beverages" | "desserts";
  image: string;
  weight: string; // e.g. "350 г"
  calories?: number;
  tags?: ("Популярное" | "Острое" | "Вегетарианское" | "Шеф-выбор")[];
}

export type TableType = "standard" | "booth" | "vip";

export interface Booking {
  id: string;
  date: string;
  time: string;
  guests: number;
  tableType: TableType;
  contactName: string;
  contactPhone: string;
  comments?: string;
  timestamp: string;
  status: "confirmed" | "cancelled" | "pending";
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  reply?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}
