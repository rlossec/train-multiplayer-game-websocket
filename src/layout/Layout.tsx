import React from "react";
import { Navbar } from "./Navbar";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  headerTitle?: string;
  headerIcon?: string;
  headerSubtitle?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  showHeader = false,
  headerTitle,
  headerIcon,
  headerSubtitle,
}) => {
  return (
    <div className="min-h-screen bg-background-alt flex flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Header conditionnel */}
      {showHeader && (
        <Header
          title={headerTitle || ""}
          icon={headerIcon || ""}
          subtitle={headerSubtitle}
        />
      )}

      {/* Contenu principal */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
