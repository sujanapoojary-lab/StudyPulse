
import "./globals.css";
import { StudyProvider } from "../context/StudyContext";

export const metadata = {
  title: "StudyPulse | Student Productivity",
  description:
    "AI-powered student productivity platform to manage study sessions, assignments, subjects and academic goals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StudyProvider>
          {children}
        </StudyProvider>
      </body>
    </html>
  );
}
