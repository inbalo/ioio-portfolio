import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = ({ title = "This page doesn't exist." }: { title?: string }) => (
  <div className="min-h-screen bg-background flex flex-col">
    <Header />
    <main className="wrap flex-1 flex flex-col justify-center py-24">
      <p className="label text-primary mb-6">404</p>
      <h1 className="type-section max-w-3xl mb-10">{title}</h1>
      <Link to="/#work" className="btn-outline self-start"><ArrowLeft className="w-4 h-4" />Back to all work</Link>
    </main>
    <Footer />
  </div>
);

export default NotFound;
