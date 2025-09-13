// Mock auth system for development
export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
}

export interface Profile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
}

// Mock user data
const mockUser: User = {
  id: "mock-user-123",
  email: "customer@mittaljewellers.com",
  full_name: "Customer Name",
  avatar_url: "/placeholder-user.jpg"
}

const mockProfile: Profile = {
  id: "mock-user-123",
  email: "customer@mittaljewellers.com",
  full_name: "Customer Name",
  avatar_url: "/placeholder-user.jpg"
}

// Mock auth functions
export const mockAuth = {
  async signUp(email: string, password: string) {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { data: { user: mockUser }, error: null }
  },

  async signInWithPassword(email: string, password: string) {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { data: { user: mockUser }, error: null }
  },

  async signOut() {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    return { error: null }
  },

  async getUser() {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100))
    return { data: { user: mockUser }, error: null }
  },

  async getSession() {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100))
    // Return no session initially to show login/signup buttons
    return { data: { session: null }, error: null }
  },

  onAuthStateChange(callback: (event: string, session: any) => void) {
    // Mock auth state change - start with no user
    setTimeout(() => {
      callback('SIGNED_OUT', null)
    }, 100)
    
    return {
      data: {
        subscription: {
          unsubscribe: () => {}
        }
      }
    }
  }
}

// Mock database functions
export const mockDatabase = {
  async getProfile(userId: string) {
    await new Promise(resolve => setTimeout(resolve, 100))
    return { data: mockProfile, error: null }
  },

  async updateProfile(profile: Partial<Profile>) {
    await new Promise(resolve => setTimeout(resolve, 500))
    return { data: { ...mockProfile, ...profile }, error: null }
  }
}
