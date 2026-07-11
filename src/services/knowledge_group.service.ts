import { axiosInterceptor } from "@/lib/axiosInterceptor";

export interface KnowledgeGroupData {
  name: string;
  description?: string;
  createdBy: number;
  accountId: number;
}

export const knowledgeGroupService = {
  async getAll(accountId?: number) {
    const response = await axiosInterceptor.get("/v1/knowledge-groups", {
      params: { accountId },
    });
    return response.data;
  },

  async getById(id: number) {
    const response = await axiosInterceptor.get(`/v1/knowledge-groups/${id}`);
    return response.data;
  },

  async create(data: KnowledgeGroupData) {
    const response = await axiosInterceptor.post("/v1/knowledge-groups", data);
    return response.data;
  },
};

export const KNOWLEDGE_GROUP_QUERY_KEYS = {
  all: (accountId?: number) => ["knowledge-groups", accountId] as const,
  byId: (id: number) => ["knowledge-groups", id] as const,
};
