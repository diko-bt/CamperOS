import { useUser } from '@/contexts/UserContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserPlus, Shield, Users, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertUserProfileSchema, type InsertUserProfile, type UserRole, defaultWidgetConfigs } from '@shared/schema';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const roleIcons = {
  admin: Shield,
  guest: UserIcon,
  family: Users,
};

const roleDescriptions = {
  admin: 'Volledige toegang tot alle widgets en instellingen',
  guest: 'Alleen-lezen toegang tot geselecteerde widgets',
  family: 'Gedeelde toegang met gezamenlijke widgets',
};

export default function ProfileSelection() {
  const { allProfiles, isLoading, selectUser, createProfile } = useUser();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertUserProfile>({
    resolver: zodResolver(insertUserProfileSchema),
    defaultValues: {
      name: '',
      role: 'guest',
      theme: 'light',
      layoutMode: 'rail',
      widgets: [],
    },
  });

  const onSubmit = async (data: InsertUserProfile) => {
    try {
      // Assign default widgets based on role
      const profileData = {
        ...data,
        widgets: defaultWidgetConfigs[data.role]
      };
      
      const profile = await createProfile(profileData);
      toast({
        title: 'Profiel aangemaakt',
        description: `Profiel "${profile.name}" is succesvol aangemaakt.`,
      });
      setIsCreateDialogOpen(false);
      form.reset();
      selectUser(profile.id);
    } catch (error) {
      toast({
        title: 'Fout',
        description: 'Er is een fout opgetreden bij het aanmaken van het profiel.',
        variant: 'destructive',
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground">Profielen laden...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">CamperOS</h1>
          <p className="text-muted-foreground">Selecteer je profiel om te beginnen</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {allProfiles.map((profile) => {
            const RoleIcon = roleIcons[profile.role];
            return (
              <Card 
                key={profile.id} 
                className="hover-elevate active-elevate-2 cursor-pointer transition-transform"
                onClick={() => selectUser(profile.id)}
                data-testid={`profile-card-${profile.id}`}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="text-lg">
                        {getInitials(profile.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="flex items-center justify-center gap-2">
                    {profile.name}
                    <RoleIcon className="h-4 w-4 text-muted-foreground" />
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {roleDescriptions[profile.role]}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center text-sm text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <span className="capitalize">{profile.theme}</span>
                    <span>•</span>
                    <span className="capitalize">{profile.layoutMode}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Card className="hover-elevate active-elevate-2 cursor-pointer transition-transform border-dashed" data-testid="button-create-profile">
                <CardHeader className="text-center h-full flex flex-col items-center justify-center">
                  <UserPlus className="h-12 w-12 text-muted-foreground mb-3" />
                  <CardTitle>Nieuw profiel</CardTitle>
                  <CardDescription>Maak een nieuw gebruikersprofiel aan</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent data-testid="dialog-create-profile">
              <DialogHeader>
                <DialogTitle>Nieuw profiel aanmaken</DialogTitle>
                <DialogDescription>
                  Vul de gegevens in voor het nieuwe profiel
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Naam</FormLabel>
                        <FormControl>
                          <Input placeholder="Vul naam in" {...field} data-testid="input-profile-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rol</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-profile-role">
                              <SelectValue placeholder="Selecteer een rol" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="admin">Admin - Volledige toegang</SelectItem>
                            <SelectItem value="guest">Gast - Alleen-lezen</SelectItem>
                            <SelectItem value="family">Gezin - Gedeelde toegang</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="theme"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Thema</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-profile-theme">
                              <SelectValue placeholder="Selecteer een thema" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="light">Licht</SelectItem>
                            <SelectItem value="dark">Donker</SelectItem>
                            <SelectItem value="ocean">Ocean</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="layoutMode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Layout</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-profile-layout">
                              <SelectValue placeholder="Selecteer een layout" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="rail">Rail - Zijbalk</SelectItem>
                            <SelectItem value="bottom">Bottom - Onderaan</SelectItem>
                            <SelectItem value="slider">Slider - Horizontaal</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <DialogFooter>
                    <Button type="submit" data-testid="button-submit-profile">
                      Profiel aanmaken
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
