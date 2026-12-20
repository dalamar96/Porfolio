import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Diagnostics | Chad Naujoks",
  description: "Internal application diagnostics.",
  robots: {index:false,follow:false},
  alternates: {canonical:"https://www.chadnaujoks.com/sentry-example-page"},
  openGraph: {title:"Application diagnostics",description:"Internal diagnostics.",url:"https://www.chadnaujoks.com/sentry-example-page"},
  twitter: {card:"summary",title:"Application diagnostics",description:"Internal diagnostics."},
};
export default function DiagnosticsLayout({children}:{children:React.ReactNode}){return <>{children}</>;}
