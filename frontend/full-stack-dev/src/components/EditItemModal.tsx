"use client";
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

type InventoryForm = {
  id?: number | string;
  sku: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  category_id: number;
  location_id: number;
  supplier_id: number;
};

type Props = {
  open: boolean;
  onClose: () => void;
  item: any | null;
};

export default function EditItemModal({ open, onClose, item }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<InventoryForm>({
    id: undefined,
    sku: "",
    name: "",
    description: "",
    quantity: 0,
    price: 0,
    category_id: 0,
    location_id: 0,
    supplier_id: 0,
  });

  useEffect(() => {
    if (!item) {
      setForm({
        id: undefined,
        sku: "",
        name: "",
        description: "",
        quantity: 0,
        price: 0,
        category_id: 0,
        location_id: 0,
        supplier_id: 0,
      });
      return;
    }

    const id = (item.id ?? item._id) as number | string | undefined;
    const sku = item.sku ?? "";
    const name = item.name ?? "";
    const description = item.description ?? "";
    const quantity = Number(item.quantity ?? 0);
    const price = Number(item.price ?? 0);

    const category_id =
      Number(item.category?.id ?? item.category_id ?? item.category ?? 0) || 0;

    const location_id =
      Number(item.warehouse?.id ?? item.location_id ?? item.warehouse ?? 0) ||
      0;

    const supplier_id =
      Number(item.supplier?.id ?? item.supplier_id ?? item.supplier ?? 0) || 0;

    setForm({
      id,
      sku,
      name,
      description,
      quantity,
      price,
      category_id,
      location_id,
      supplier_id,
    });
  }, [item]);

  const updateMutation = useMutation({
    mutationFn: async (payload: InventoryForm) => {
      if (!payload.id) throw new Error("Missing id");
      const res = await api.put(`/inventory/${payload.id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      onClose();
    },
    onError: (err) => {
      console.error("Error updating item", err);
    },
  });

  const handleChange =
    (key: keyof InventoryForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        e.target.type === "number" ? Number(e.target.value) : e.target.value;
      setForm((s) => ({ ...s, [key]: value }));
    };

  const handleSubmit = () => {
    if (!form.id) return;
    updateMutation.mutate(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Inventory Item</DialogTitle>
      <DialogContent>
        <Box className="flex flex-col gap-3 mt-2">
          <TextField
            label="SKU"
            value={form.sku}
            onChange={handleChange("sku")}
            fullWidth
          />
          <TextField
            label="Name"
            value={form.name}
            onChange={handleChange("name")}
            fullWidth
            required
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={handleChange("description")}
            fullWidth
            multiline
          />
          <TextField
            label="Quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange("quantity")}
            fullWidth
          />
          <TextField
            label="Price"
            type="number"
            value={form.price}
            onChange={handleChange("price")}
            fullWidth
          />
          <TextField
            label="Category ID"
            type="number"
            value={form.category_id}
            onChange={handleChange("category_id")}
            fullWidth
          />
          <TextField
            label="Location ID"
            type="number"
            value={form.location_id}
            onChange={handleChange("location_id")}
            fullWidth
          />
          <TextField
            label="Supplier ID"
            type="number"
            value={form.supplier_id}
            onChange={handleChange("supplier_id")}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={updateMutation.isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={updateMutation.isPending || !form.name}
        >
          {updateMutation.isPending ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
