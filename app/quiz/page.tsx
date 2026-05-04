import type { Metadata } from "next";
import QuizPage from "./QuizPage";

export const metadata: Metadata = {
  title: "Ritual Quiz | Drift Cosmetics",
  description: "Find your Drift Cosmetics ritual with a quick guided quiz.",
};

export default function Page() {
  return <QuizPage />;
}
