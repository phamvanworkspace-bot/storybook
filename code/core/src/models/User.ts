/**
 * User role types
 */
export type UserRole = 'admin' | 'editor' | 'viewer' | 'guest';

/**
 * User entity model
 */
export interface User {
  /**
   * Unique identifier for the user
   */
  id: string;

  /**
   * User's display name
   */
  name: string;

  /**
   * User's email address
   */
  email: string;

  /**
   * URL to user's avatar image
   */
  avatar?: string;

  /**
   * User's role in the system
   */
  role: UserRole;

  /**
   * Timestamp when the user was created
   */
  createdAt: Date;

  /**
   * Timestamp when the user was last updated
   */
  updatedAt: Date;
}
