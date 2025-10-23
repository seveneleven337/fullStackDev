import React, { useState } from "react";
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

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function NewItemModal({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    sku: "",
    name: "",
    description: "",
    quantity: 0,
    price: 0,
    category_id: 0,
    location_id: 0,
    supplier_id: 0,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: typeof form) => {
      const res = await api.post("/inventory", payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      onClose();
      // reset
      setForm({
        sku: "",
        name: "",
        description: "",
        quantity: 0,
        price: 0,
        category_id: 0,
        location_id: 0,
        supplier_id: 0,
      });
    },
    onError: (err) => {
      console.error("Error creating item", err);
    },
  });

  const handleChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        e.target.type === "number" ? Number(e.target.value) : e.target.value;
      setForm((s) => ({ ...s, [key]: value }));
    };

  const handleSubmit = () => {
    if (!form.name) return;
    createMutation.mutate(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>New Inventory Item</DialogTitle>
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
        <Button onClick={onClose} disabled={createMutation.isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={createMutation.isPending || !form.name}
        >
          {createMutation.isPending ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
