"use client";

import BusinessCard from "@/app/components/business/BusinessCard";
import BusinessEmpty from "@/app/components/business/BusinessEmpty";
import { useEffect, useState } from "react";

export default function BusinessPage() {
  const [business, setBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const res = await fetch("/api/business?userId=69cc088e234fdc9a5589216e"); // temp
        const data = await res.json();

        setBusiness(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, []);

  if (loading) {
    return <p className="text-white/60">Loading...</p>;
  }

  return (
    <div>
      {!business ? (
        <BusinessEmpty/>
      ) : (
        <BusinessCard data={business} />
      )}
    </div>
  );
}