import React from 'react';
import { useAuthStore } from '../lib/stores/useAuthStore';
import { Icons } from '../constants';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

export const ProfileView: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated() || !user) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4">
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
                <Icons.UserCircle />
            </div>
            <h2 className="text-xl font-semibold">Guest User</h2>
            <p className="text-slate-500 max-w-sm">Please log in to manage your profile and access all features.</p>
        </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
          <div className="flex items-center gap-2 mt-1">
             <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider">
               {user.role}
             </span>
             <span className="text-slate-500 text-sm">{user.email}</span>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Manage your personal information and account settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue={user.name} disabled className="bg-slate-50 dark:bg-slate-900" />
            </div>
             <div className="space-y-2">
              <Label>Email Address</Label>
              <Input defaultValue={user.email} disabled className="bg-slate-50 dark:bg-slate-900" />
            </div>
             <div className="space-y-2">
              <Label>Role</Label>
              <Input defaultValue={user.role} disabled className="bg-slate-50 dark:bg-slate-900" />
            </div>
            <div className="space-y-2">
              <Label>User ID</Label>
              <Input defaultValue={user.id} disabled className="font-mono bg-slate-50 dark:bg-slate-900" />
            </div>
          </div>
          
          <div className="pt-4 flex justify-end">
             <Button disabled variant="outline">Save Changes (Coming Soon)</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-100 dark:border-red-900/50">
        <CardHeader>
           <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
           <CardDescription>Irreversible account actions.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button variant="destructive">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  );
};