import "./globals.css";

export const metadata = {
  title: "Newsletter com IA",
  description: "Uma newsletter feita com ajuda de Inteligência Artificial.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
