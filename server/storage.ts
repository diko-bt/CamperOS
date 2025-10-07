import { type UserProfile, type InsertUserProfile, userProfileSchema, defaultWidgetConfigs } from "@shared/schema";
import { randomUUID } from "crypto";
import * as fs from "fs/promises";
import * as path from "path";

const DATA_DIR = path.join(process.cwd(), 'data');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');

export interface IStorage {
  // User profile methods
  getUserProfile(id: string): Promise<UserProfile | undefined>;
  getUserProfileByName(name: string): Promise<UserProfile | undefined>;
  getAllUserProfiles(): Promise<UserProfile[]>;
  createUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  updateUserProfile(id: string, profile: Partial<UserProfile>): Promise<UserProfile>;
  deleteUserProfile(id: string): Promise<boolean>;
  
  // Persistence methods
  saveToFile(): Promise<void>;
  loadFromFile(): Promise<void>;
}

export class MemStorage implements IStorage {
  private profiles: Map<string, UserProfile>;

  constructor() {
    this.profiles = new Map();
    this.initializeStorage();
  }

  private async initializeStorage() {
    await this.ensureDataDirectory();
    await this.loadFromFile();
    
    // Create default admin profile if no profiles exist
    if (this.profiles.size === 0) {
      await this.createDefaultProfiles();
    }
  }

  private async ensureDataDirectory() {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
    } catch (error) {
      console.error('Failed to create data directory:', error);
    }
  }

  private async createDefaultProfiles() {
    const adminProfile: InsertUserProfile = {
      name: 'Admin',
      role: 'admin',
      theme: 'light',
      layoutMode: 'rail',
      widgets: defaultWidgetConfigs.admin
    };

    await this.createUserProfile(adminProfile);
  }

  async getUserProfile(id: string): Promise<UserProfile | undefined> {
    return this.profiles.get(id);
  }

  async getUserProfileByName(name: string): Promise<UserProfile | undefined> {
    return Array.from(this.profiles.values()).find(
      (profile) => profile.name.toLowerCase() === name.toLowerCase()
    );
  }

  async getAllUserProfiles(): Promise<UserProfile[]> {
    return Array.from(this.profiles.values());
  }

  async createUserProfile(insertProfile: InsertUserProfile): Promise<UserProfile> {
    const id = randomUUID();
    const profile: UserProfile = {
      ...insertProfile,
      id,
      createdAt: new Date().toISOString()
    };
    
    // Validate the profile
    userProfileSchema.parse(profile);
    
    this.profiles.set(id, profile);
    await this.saveToFile();
    return profile;
  }

  async updateUserProfile(id: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const profile = this.profiles.get(id);
    if (!profile) {
      throw new Error(`Profile with id ${id} not found`);
    }

    const updatedProfile: UserProfile = {
      ...profile,
      ...updates,
      id, // Ensure id doesn't change
      createdAt: profile.createdAt // Ensure createdAt doesn't change
    };

    // Validate the updated profile
    userProfileSchema.parse(updatedProfile);

    this.profiles.set(id, updatedProfile);
    await this.saveToFile();
    return updatedProfile;
  }

  async deleteUserProfile(id: string): Promise<boolean> {
    const deleted = this.profiles.delete(id);
    if (deleted) {
      await this.saveToFile();
    }
    return deleted;
  }

  async saveToFile(): Promise<void> {
    try {
      const data = Array.from(this.profiles.values());
      await fs.writeFile(PROFILES_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to save profiles to file:', error);
    }
  }

  async loadFromFile(): Promise<void> {
    try {
      const fileContent = await fs.readFile(PROFILES_FILE, 'utf-8');
      const data = JSON.parse(fileContent) as UserProfile[];
      
      this.profiles = new Map();
      data.forEach(profile => {
        // Validate each profile
        const validatedProfile = userProfileSchema.parse(profile);
        this.profiles.set(validatedProfile.id, validatedProfile);
      });
    } catch (error) {
      // File doesn't exist or is invalid - start fresh
      this.profiles = new Map();
    }
  }
}

export const storage = new MemStorage();
