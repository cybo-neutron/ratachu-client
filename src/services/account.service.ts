import { axiosInterceptor } from "@/lib/axiosInterceptor";

export interface Account {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AccountUser {
  id: number;
  accountId: number;
  userId: number;
  role: 'admin' | 'manager' | 'user';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const accountService = {
  async getUserAccounts(): Promise<AccountUser[]> {
    const response = await axiosInterceptor.get("/v1/accounts/user");
    return response.data;
  },

  async createAccount(data: { name: string }): Promise<Account> {
    const response = await axiosInterceptor.post("/v1/accounts", data);
    return response.data;
  },
};
