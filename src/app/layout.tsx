import "../style/globals.css";
import { ReactNode } from "react";
import { AppProviders } from "../app/providers/providers";

export const metadata = {
  title: " Login ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
