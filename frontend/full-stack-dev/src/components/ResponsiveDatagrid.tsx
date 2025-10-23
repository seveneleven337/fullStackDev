import { useState, useEffect } from "react";
import {
  DataGrid,
  GridColDef,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import { InventoryRow } from "@/types/Common-types";
import { Button, Stack } from "@mui/material";

interface ResponsiveDataGridProps {
  rows: InventoryRow[];
  onDelete: (id: string) => void;
  onEdit: (row: InventoryRow) => void;
  isLoading?: boolean;
}

export default function ResponsiveDatagrid({
  rows,
  onEdit,
  onDelete,
  isLoading,
}: ResponsiveDataGridProps) {
  const [columnVisibility, setColumnVisibility] =
    useState<GridColumnVisibilityModel>({});

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "sku", headerName: "SKU", width: 130 },
    { field: "name", headerName: "Name", width: 200 },
    { field: "description", headerName: "Description", width: 250 },
    { field: "quantity", headerName: "Quantity", type: "number", width: 130 },
    { field: "price", headerName: "Price", type: "number", width: 130 },
    { field: "category", headerName: "Category", width: 150 },
    { field: "location", headerName: "Location", width: 150 },
    { field: "supplier", headerName: "Supplier", width: 150 },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const row = params.row as InventoryRow;
        return (
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={() => onEdit(row)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => onDelete(String(row.id))}
            >
              Delete
            </Button>
          </Stack>
        );
      },
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setColumnVisibility({
        id: true,
        sku: width > 400,
        name: true,
        description: width > 700,
        quantity: true,
        price: width > 600,
        category: width > 800,
        location: true,
        supplier: width > 1000,
        actions: true,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="p-5">
      {/* Data Grid */}
      <DataGrid
        rows={rows}
        columns={columns}
        columnVisibilityModel={columnVisibility}
        onColumnVisibilityModelChange={(newModel) =>
          setColumnVisibility(newModel)
        }
        pageSizeOptions={[5, 10, 20]}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        loading={isLoading}
      />
    </div>
  );
}
