export interface Users {
    id: number;
    username: string;
    password?: string | null;
    firstName: string;
    lastName: string;
    emailAddress: string;
    phoneNumber: string;
  }