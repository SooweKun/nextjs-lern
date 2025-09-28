import { GlobalProvider } from '@/components/providers/global-provider';
import './globals.css';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
         
        <GlobalProvider>
            {children}
        </GlobalProvider>
      </body>
    </html>
  );
}
