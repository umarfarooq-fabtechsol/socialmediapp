import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ProfileCard from "@/components/cards/ProfileCard";
import SuggestedUserCard from "@/components/cards/SuggestedUserCard";
import { suggestedUsers } from "@/utils/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Social Media Platform",
  description: "Social Media Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100`}
      >
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-[250px_1fr_250px] gap-4 p-4">
          {/* Left Sidebar - Profile */}
          <aside className="bg-white rounded-lg shadow p-4 hidden md:block">
            <ProfileCard />
            <nav className="mt-6 space-y-3">
              <a href="#" className="block text-gray-700 hover:text-blue-500">
                Home
              </a>
              <a href="#" className="block text-gray-700 hover:text-blue-500">
                Messages
              </a>
              <a href="#" className="block text-gray-700 hover:text-blue-500">
                Settings
              </a>
            </nav>
          </aside>

          {/* Main Content - Posts */}
          <main className="bg-white rounded-lg shadow p-4">{children}</main>

          {/* Right Sidebar - Suggested Users */}
          <aside className="bg-white rounded-lg shadow p-4 hidden md:block">
            <h3 className="text-lg font-semibold mb-4">Suggested Users</h3>
            <div className="space-y-4">
              <aside className="bg-white rounded-lg shadow p-4 hidden md:block">
                <h3 className="text-lg font-semibold mb-4">Suggested Users</h3>
                <div className="space-y-4">
                  {suggestedUsers.map((user) => (
                    <SuggestedUserCard key={user.id} user={user} />
                  ))}
                </div>
              </aside>
            </div>
          </aside>
        </div>
      </body>
    </html>
  );
}
