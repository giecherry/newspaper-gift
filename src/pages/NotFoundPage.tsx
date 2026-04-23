import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="py-24 text-center">
        <p className="font-serif font-bold text-6xl mb-4">
          404
        </p>
        <p className="text-sm mb-6">
          This page doesn't exist or has been deleted.
        </p>
        <button
          onClick={() => navigate("/")}
          className="font-bold text-sm hover:underline"
        >
          ← Back to home
        </button>
      </div>
    </Layout>
  );
}
