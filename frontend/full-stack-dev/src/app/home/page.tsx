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
import NewItemModal from "@/components/NewItemModal";
import EditItemModal from "@/components/EditItemModal";

export default function InventoryPage() {
  const [rows, setRows] = useState<InventoryRow[]>([]);
  const [openNew, setOpenNew] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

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

  const handleEdit = async (row: InventoryRow) => {
    let original = data?.find((d) => String(d.id) === String(row.id));
    if (!original) {
      try {
        const res = await api.get(`/inventory/${row.id}`);
        original = res.data;
      } catch (err) {
        console.error("Failed to fetch item by id", err);
      }
    }

    console.log("opening edit for item:", original ?? row);
    setSelectedItem(original ?? row);
    setEditOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  if (isLoading) return <div>loading inventory</div>;
  if (error) return <div>Error loading inventory</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="mt-8 p-5 flex-grow">
        <div className="flex justify-between m-4">
          <h1 className="text-2xl font-bold">Inventory</h1>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenNew(true)}
          >
            Add New Item
          </Button>
        </div>

        <ResponsiveDatagrid
          rows={rows}
          onDelete={handleDelete}
          onEdit={handleEdit}
          isLoading={isLoading}
        />

        <NewItemModal open={openNew} onClose={() => setOpenNew(false)} />
        <EditItemModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          item={selectedItem}
        />

        <Footer />
      </main>
    </div>
  );
}
