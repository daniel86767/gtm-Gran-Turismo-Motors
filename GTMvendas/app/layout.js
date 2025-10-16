import Header from "../components/Header";
import "./globals.css";


export const metadata = {
  title: "Gran Turismo Motors",
  description: "site de vendas de carros",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
