import AuthProvider from "@/providers/auth.provider";
import TanstackProvider from "@/providers/tanstack.provider";
import Navbar from "@/components/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <TanstackProvider>
      <AuthProvider>
        <Navbar />
        {children}
      </AuthProvider>
    </TanstackProvider>
  );
}
