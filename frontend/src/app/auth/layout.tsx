import TanstackProvider from "@/providers/tanstack.provider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TanstackProvider>{children}</TanstackProvider>;
}
