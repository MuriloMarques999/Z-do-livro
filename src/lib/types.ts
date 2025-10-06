import type { SuggestBestCourierInput } from "@/ai/flows/suggest-best-courier";

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  condition: 'New' | 'Used';
  coverImage: string;
  imageHint: string;
  description: string;
  category: string;
};

export type CartItem = {
  book: Book;
  quantity: number;
};

export type Order = {
  id: string;
  customerName: string;
  items: { bookId: string; quantity: number, title: string, price: number }[];
  status: 'Pending' | 'Confirmed' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  total: number;
  deliveryAddress: {
    street: string;
    city: string;
    zip: string;
    latitude: number;
    longitude: number;
  };
  merchantLocation: {
    latitude: number;
    longitude: number;
  };
  date: string;
};

export type Courier = SuggestBestCourierInput['availableCouriers'][0] & { name: string; status: 'Available' | 'On Delivery' };
