/// <reference types="node" />

// Global type declarations for the project
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Add your environment variables here
      // Example:
      // API_KEY: string;
      // PORT: string;
    }
  }
}

export {};