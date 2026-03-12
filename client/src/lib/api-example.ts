/**
 * api-example.ts
 * 
 * This file demonstrates how to connect your React frontend to the PHP backend
 * you will host on XAMPP/WAMP.
 * 
 * To use this in your real app:
 * 1. Change API_BASE_URL to match where your PHP files are hosted
 * 2. Replace the localStorage logic in your React components with these functions
 */

const API_BASE_URL = "http://localhost/php_backend";

export const api = {
  /**
   * Log a user in
   */
  async login(email: string, password: string, role: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      return data;
    } catch (error) {
      console.error("Login Error:", error);
      throw error;
    }
  },

  /**
   * Register a new user
   */
  async signup(name: string, email: string, password: string, role: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/signup.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role }),
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      return data;
    } catch (error) {
      console.error("Signup Error:", error);
      throw error;
    }
  },

  /**
   * Fetch all student data (profile, grades, attendance)
   */
  async getStudentData(studentId: number) {
    try {
      const response = await fetch(`${API_BASE_URL}/get_student_data.php?student_id=${studentId}`);
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      return data;
    } catch (error) {
      console.error("Fetch Data Error:", error);
      throw error;
    }
  }
};

/* 
 * EXAMPLE: How to use this in Home.tsx instead of localStorage:
 * 
 * const handleLogin = async (e) => {
 *   e.preventDefault();
 *   try {
 *     const result = await api.login(email, password, loginRole);
 *     
 *     if (result.status === "success") {
 *       localStorage.setItem("current_user", JSON.stringify(result.user));
 *       toast({ title: "Welcome back!" });
 *       // redirect...
 *     }
 *   } catch (error) {
 *     toast({ title: "Login failed", description: error.message, variant: "destructive" });
 *   }
 * };
 */