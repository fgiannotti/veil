import { ROLES, type Role } from "@/lib/roles";
import { SENIORITIES, type Seniority } from "@/lib/seniority";

const ROLE_ALIASES: Record<string, Role> = {
  backend: "backend",
  "backend developer": "backend",
  frontend: "frontend",
  "frontend developer": "frontend",
  fullstack: "fullstack",
  "fullstack developer": "fullstack",
  developer: "fullstack",
  mobile: "mobile",
  devops: "devops",
  "devops engineer": "devops",
  sre: "devops",
  data: "data",
  "data scientist": "data",
  "data engineer": "data",
  qa: "qa",
  "qa engineer": "qa",
  design: "design",
  designer: "design",
  product: "product",
  "product manager": "product",
  manager: "manager",
  "engineering manager": "manager",
};

export function normalizeSeedRole(role: string): Role | null {
  const key = role.trim().toLowerCase();
  if ((ROLES as readonly string[]).includes(key)) return key as Role;
  return ROLE_ALIASES[key] ?? null;
}

export function normalizeSeedSeniority(seniority: string): Seniority | null {
  const key = seniority.trim().toLowerCase();
  if ((SENIORITIES as readonly string[]).includes(key)) return key as Seniority;
  return null;
}
