import { Navbar } from "./Navbar";
import { ProfileCard } from "./ProfileCard";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen p-4 lg:p-8 relative">
      <Navbar />

      <div className="max-w-[1200px] mx-auto lg:grid lg:grid-cols-[400px_1fr] gap-24 lg:px-20 relative pt-40">
        <aside className="block lg:h-full relative">
          <ProfileCard />
        </aside>

        <main className="flex flex-col gap-32 px-4 lg:px-0">{children}</main>
      </div>
    </div>
  );
}
