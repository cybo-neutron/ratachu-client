import { axiosInterceptor } from "@/lib/axiosInterceptor";

export type KnowledgeSourceType = "pdf" | "video" | "website" | "text" | "other";

export interface CreateKnowledgeSourceData {
  name?: string;
  type: KnowledgeSourceType;
  content?: string;
  url?: string;
  metadata?: Record<string, unknown>;
  createdBy: number;
  knowledgeGroupId: number;
  accountId: number;
}

export const knowledgeSourceService = {
  async getByGroupId(groupId: number) {
    const response = await axiosInterceptor.get(`/v1/knowledge-sources/${groupId}/sources`);
    return response.data as any[];
  },

  async create(data: CreateKnowledgeSourceData) {
    const response = await axiosInterceptor.post("/v1/knowledge-sources", data);
    return response.data;
  },

  async delete(id: number) {
    const response = await axiosInterceptor.delete(`/v1/knowledge-sources/${id}`);
    return response.data;
  },

  async uploadFile(file: File, groupId: number, createdBy: number, accountId: number) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("knowledgeGroupId", String(groupId));
    formData.append("createdBy", String(createdBy));
    formData.append("accountId", String(accountId));
    const response = await axiosInterceptor.post("/v1/knowledge-sources/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },
};

export const QUERY_KEYS = {
  knowledgeSources: (groupId: number) => ["knowledge-sources", groupId] as const,
  knowledgeGroups: () => ["knowledge-groups"] as const,
};
