import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Alfredo Hand | Real Estate Advisory · Dubai',
  description: 'Asesoría inmobiliaria personalizada en Dubái. Proyectos off-plan y oportunidades de inversión. Personalized real estate advisory in Dubai.',
  openGraph: { title: 'Alfredo Hand | Dubai Real Estate Advisory', description: 'Una nueva perspectiva para invertir en Dubái.', type: 'website', locale: 'es', alternateLocale: ['en'] },
  icons: { icon: '/icon.svg' },
};
export const viewport: Viewport = { themeColor: '#101311', colorScheme: 'dark' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="es"><body>{children}</body></html>;
}
