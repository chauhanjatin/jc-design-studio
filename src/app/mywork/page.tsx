import WorkPage from "../work/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Work & Case Studies | Jatin Chauhan — UX/UI Designer",
  description:
    "Explore 12 production UX/UI design projects, mobile applications, and web platforms crafted by Jatin Chauhan.",
};

export default function MyWorkRoute() {
  return <WorkPage />;
}
