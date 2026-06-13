export interface AuthState {
  user: any | null;       
  token: string | null;  
  isLoading: boolean;    

 
  
  checkUser: () => Promise<void>;
  signUp: (data: any) => Promise<{ success: boolean; error?: string }>;
  signIn: (data: any) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  
 
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updatePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>;
}