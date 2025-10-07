import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import type { UserProfile, InsertUserProfile, WidgetId, WidgetPermission } from '@shared/schema';

interface UserContextType {
  currentUser: UserProfile | null;
  allProfiles: UserProfile[];
  isLoading: boolean;
  selectUser: (profileId: string) => void;
  createProfile: (profile: InsertUserProfile) => Promise<UserProfile>;
  updateProfile: (profileId: string, updates: Partial<UserProfile>) => Promise<void>;
  deleteProfile: (profileId: string) => Promise<void>;
  logout: () => void;
  hasWidgetPermission: (widgetId: WidgetId, requiredPermission?: 'full' | 'view-only') => boolean;
  getWidgetPermission: (widgetId: WidgetId) => WidgetPermission;
  isAdmin: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    return localStorage.getItem('currentUserId');
  });

  // Fetch all profiles
  const { data: allProfiles = [], isLoading } = useQuery<UserProfile[]>({
    queryKey: ['/api/profiles'],
  });

  // Get current user profile
  const currentUser = allProfiles.find(p => p.id === currentUserId) || null;

  // Update localStorage when user changes
  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem('currentUserId', currentUserId);
    } else {
      localStorage.removeItem('currentUserId');
    }
  }, [currentUserId]);

  const selectUser = (profileId: string) => {
    setCurrentUserId(profileId);
  };

  const logout = () => {
    setCurrentUserId(null);
  };

  // Create profile mutation
  const createProfileMutation = useMutation({
    mutationFn: async (profile: InsertUserProfile) => {
      const res = await apiRequest('POST', '/api/profiles', profile);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/profiles'] });
    },
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<UserProfile> }) => {
      const res = await apiRequest('PATCH', `/api/profiles/${id}`, updates);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/profiles'] });
    },
  });

  // Delete profile mutation
  const deleteProfileMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/profiles/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/profiles'] });
    },
  });

  const createProfile = async (profile: InsertUserProfile): Promise<UserProfile> => {
    return createProfileMutation.mutateAsync(profile);
  };

  const updateProfile = async (profileId: string, updates: Partial<UserProfile>) => {
    await updateProfileMutation.mutateAsync({ id: profileId, updates });
  };

  const deleteProfile = async (profileId: string) => {
    if (currentUserId === profileId) {
      setCurrentUserId(null);
    }
    await deleteProfileMutation.mutateAsync(profileId);
  };

  // Permission checking functions
  const getWidgetPermission = (widgetId: WidgetId): WidgetPermission => {
    if (!currentUser) return 'hidden';
    const widget = currentUser.widgets.find(w => w.id === widgetId);
    return widget?.permission || 'hidden';
  };

  const hasWidgetPermission = (widgetId: WidgetId, requiredPermission: 'full' | 'view-only' = 'view-only'): boolean => {
    const permission = getWidgetPermission(widgetId);
    
    if (permission === 'hidden') return false;
    if (requiredPermission === 'view-only') return permission === 'view-only' || permission === 'full';
    if (requiredPermission === 'full') return permission === 'full';
    
    return false;
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <UserContext.Provider value={{
      currentUser,
      allProfiles,
      isLoading,
      selectUser,
      createProfile,
      updateProfile,
      deleteProfile,
      logout,
      hasWidgetPermission,
      getWidgetPermission,
      isAdmin,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}
