export const routes = {
  overview: "/workspace/1/overview",
  projects: "/dashboard/projects",
  project: (id: string) => `/workspace/1/projects/${id}/tasks`,
  assistant: "/workspace/1/assistant",
};
