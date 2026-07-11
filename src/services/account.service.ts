import { axiosInterceptor } from "@/lib/axiosInterceptor";

export interface Account {
  id: number;
  name: string;
  isActive: boolean;
  role: 'admin' | 'manager' | 'user';
}

export const accountService = {
  async getUserAccounts(): Promise<Account[]> {
    const response = await axiosInterceptor.get("/v1/accounts/user");
    return response.data;
  },

  async createAccount(data: { name: string }): Promise<Account> {
    const response = await axiosInterceptor.post("/v1/accounts", data);
    return response.data;
  },
};
