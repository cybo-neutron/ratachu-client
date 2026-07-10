import { axiosInterceptor } from "@/lib/axiosInterceptor";

export interface KnowledgeGroupData {
  name: string;
  description?: string;
  createdBy: number;
}

export const knowledgeGroupService = {
  async getAll() {
    const response = await axiosInterceptor.get("/v1/knowledge-groups");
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
  all: () => ["knowledge-groups"] as const,
  byId: (id: number) => ["knowledge-groups", id] as const,
};
