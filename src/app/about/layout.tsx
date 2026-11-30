import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Jatin Chauhan | Senior UX/UI & Product Designer",
  description:
    "Learn about Jatin Chauhan's 13+ year design journey, work experience across India, UK, and US, core design principles, and product capabilities.",
  openGraph: {
    title: "About Jatin Chauhan | Senior UX/UI & Product Designer",
    description:
      "Explore 13+ years of UX/UI craft, leadership roles, and global product work by Jatin Chauhan.",
    images: ["/images/jatin.jpg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
