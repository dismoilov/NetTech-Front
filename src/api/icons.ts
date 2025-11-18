import { Network, Shield, Camera, Phone, Lock, Activity, Code, Server, Globe, Cpu, Database, Cloud } from "lucide-react";
import type { ComponentType } from "react";

const map: Record<string, ComponentType<any>> = {
  Network,
  Shield,
  Camera,
  Phone,
  Lock,
  Activity,
  Code,
  Server,
  Globe,
  Cpu,
  Database,
  Cloud,
};

export function iconByKey(key?: string) {
  if (!key) return Network;
  return map[key] || Network;
}
