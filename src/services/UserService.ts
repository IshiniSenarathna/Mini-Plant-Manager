import axios from "axios";

export interface UserCompany {
  name?: string;
}

export interface UserAddress {
  city?: string;
}

export interface User {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  company?: UserCompany;
  address?: UserAddress;
}

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers(): Promise<User[]> {
  const res = await axios.get<User[]>(BASE_URL);
  return res.data;
}

export async function getUser(id: number): Promise<User> {
  const res = await axios.get<User>(`${BASE_URL}/${id}`);
  return res.data;
}
