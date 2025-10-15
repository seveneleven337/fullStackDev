// app/inventory/page.tsx
"use client";

import { useEffect, useState } from "react";
import { InventoryItem } from "../../store/store";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { InventoryRow } from "@/types/Common-types";
import ResponsiveDatagrid from "@/components/ResponsiveDatagrid";

export default function InventoryPage() {
  const [rows, setRows] = useState<InventoryRow[]>([]);

  const router = useRouter();
  const queryClient = useQueryClient();

  // React Query to fetch inventory array
  const { data, isLoading, error } = useQuery<InventoryItem[]>({
    queryKey: ["inventory"],
    queryFn: async () => {
      const res = await api.get("/inventory");
      return res.data;
    },
  });

  // Delete an inventory item by ID
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/inventory/${id}`);
    },
    onSuccess: () => {
      // Invalidate and refetch inventory data after deletion
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
    },
    onError: (err) => {
      console.error("Error deleting inventory item:", err);
    },
  });

  // Update Zustand store when data arrives
  useEffect(() => {
    if (!data) return;
    // Map raw data to a flat structure (InventoryRow[]) for the table
    const formatted: InventoryRow[] = data.map((item) => ({
      id: Number(item.id),
      sku: item.sku,
      name: item.name,
      description: item.description,
      quantity: item.quantity,
      price: Number(item.price ?? 0),
      category:
        typeof item.category === "string"
          ? item.category
          : item.category?.name ?? "",
      location:
        typeof item.warehouse === "string"
          ? item.warehouse
          : item.warehouse?.name ?? "",
      supplier:
        typeof item.supplier === "string"
          ? item.supplier
          : item.supplier?.name ?? "",
    }));

    setRows(formatted);
  }, [data]);

  const handleEdit = (id: string) => {
    router.push(`/inventory/edit/${id}`);
  };

  const handleDelete = (id: string) => {
    console.log("Delete:", id);
    deleteMutation.mutate(id);
  };

  if (isLoading) return <div>loading inventory</div>;
  if (error) return <div>Error loading inventory</div>;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="mt-8 p-5 flex-1">
        {/* Header */}
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">Inventory</h1>
          <Button
            variant="contained"
            color="primary"
            onClick={() => router.push("/add-item")}
          >
            Add New Item
          </Button>
        </div>
        {/* Data Grid */}
        <ResponsiveDatagrid
          rows={rows}
          onDelete={handleDelete}
          onEdit={handleEdit}
          isLoading={isLoading}
        />
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
