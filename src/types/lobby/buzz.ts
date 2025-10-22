import type { User } from "../user";

export interface Buzz {
  user: User;
  answer: string;
  buzzer_time: number;
  buzz_points: number;
}
