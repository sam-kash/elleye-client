import Navbar from "../components/Navbar/Navbar";

export default function MainLayout({ children }) {
  return (
    <main className="bg-[#090909] min-h-screen text-white">
      <Navbar />
      {children}
    </main>
  );
}
