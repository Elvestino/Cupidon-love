import type { Metadata, Viewport } from "next";
import "./globals.css";
import PwaTracker from "../components/PwaTracker";

export const metadata: Metadata = {
  title: "Cupidon · Le calculateur d’amour",
  description: "Entre deux prénoms et laisse Cupidon compter les lettres pour révéler votre pourcentage d’amour.",
  applicationName: "Cupidon",
  appleWebApp: { capable: true, title: "Cupidon", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c9184a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <PwaTracker />
      </body>
    </html>
  );
}
