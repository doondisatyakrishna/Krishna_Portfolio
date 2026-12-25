import { createContext, useContext } from "react";
import type {
  Profile,
  Project,
  ExperienceItem,
  InterestItem,
  UpdateItem,
  BlogPost,
} from "./types";

export interface Content {
  profile: Profile & { blogHeading: string; blogIntro: string };
  projects: Project[];
  experience: ExperienceItem[];
  interests: InterestItem[];
  updates: UpdateItem[];
  skills: { category: string; items: string[] }[];
  blogs: BlogPost[];
}
import published from "./content.json";
export const starter = published as unknown as Content;
export const Context = createContext(starter);
export const useContent = () => useContext(Context);
