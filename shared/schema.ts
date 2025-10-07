import { z } from "zod";

// User role types
export type UserRole = 'admin' | 'guest' | 'family';

// Theme types
export type Theme = 'light' | 'dark' | 'ocean';

// Layout types
export type LayoutMode = 'rail' | 'bottom' | 'slider';

// Widget types
export type WidgetId = 
  | 'weather' 
  | 'calendar' 
  | 'energy' 
  | 'smarthome' 
  | 'multimedia' 
  | 'maps' 
  | 'cinema'
  | 'communication'
  | 'health'
  | 'finance'
  | 'camera'
  | 'news'
  | 'ai-studio'
  | 'creative';

export type WidgetState = 'active' | 'paused' | 'disabled';

// Widget permission types
export type WidgetPermission = 'full' | 'view-only' | 'hidden';

// Widget configuration per user
export interface WidgetConfig {
  id: WidgetId;
  state: WidgetState;
  position: number;
  permission: WidgetPermission;
}

// User profile schema
export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  theme: Theme;
  layoutMode: LayoutMode;
  widgets: WidgetConfig[];
  createdAt: string;
}

// Zod schemas for validation
export const widgetConfigSchema = z.object({
  id: z.enum(['weather', 'calendar', 'energy', 'smarthome', 'multimedia', 'maps', 'cinema', 'communication', 'health', 'finance', 'camera', 'news', 'ai-studio', 'creative']),
  state: z.enum(['active', 'paused', 'disabled']),
  position: z.number(),
  permission: z.enum(['full', 'view-only', 'hidden'])
});

export const userProfileSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  role: z.enum(['admin', 'guest', 'family']),
  avatar: z.string().optional(),
  theme: z.enum(['light', 'dark', 'ocean']),
  layoutMode: z.enum(['rail', 'bottom', 'slider']),
  widgets: z.array(widgetConfigSchema),
  createdAt: z.string()
});

export const insertUserProfileSchema = userProfileSchema.omit({ id: true, createdAt: true });

export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;

// Default widget configurations by role
export const defaultWidgetConfigs: Record<UserRole, WidgetConfig[]> = {
  admin: [
    { id: 'weather', state: 'active', position: 0, permission: 'full' },
    { id: 'calendar', state: 'active', position: 1, permission: 'full' },
    { id: 'energy', state: 'active', position: 2, permission: 'full' },
    { id: 'smarthome', state: 'active', position: 3, permission: 'full' },
    { id: 'multimedia', state: 'active', position: 4, permission: 'full' },
    { id: 'maps', state: 'active', position: 5, permission: 'full' },
  ],
  guest: [
    { id: 'weather', state: 'active', position: 0, permission: 'view-only' },
    { id: 'multimedia', state: 'active', position: 1, permission: 'view-only' },
    { id: 'maps', state: 'active', position: 2, permission: 'view-only' },
  ],
  family: [
    { id: 'weather', state: 'active', position: 0, permission: 'full' },
    { id: 'calendar', state: 'active', position: 1, permission: 'full' },
    { id: 'multimedia', state: 'active', position: 2, permission: 'full' },
    { id: 'maps', state: 'active', position: 3, permission: 'full' },
    { id: 'health', state: 'active', position: 4, permission: 'full' },
  ]
};
