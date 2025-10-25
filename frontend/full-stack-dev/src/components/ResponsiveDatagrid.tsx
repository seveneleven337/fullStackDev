import { useState, useEffect } from "react";
import {
  DataGrid,
  GridColDef,
  GridColumnVisibilityModel,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import { InventoryRow } from "@/types/Common-types";
import {
  Button,
  Stack,
  IconButton,
  useMediaQuery,
  useTheme,
  Box,
} from "@mui/material";
import { PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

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

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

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
      width: 200,
      sortable: false,
      filterable: false,
      renderCell: (params: GridRenderCellParams<any, InventoryRow>) => {
        const row = params.row as InventoryRow;
        return (
          // make the cell use full height and center contents both axis
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Stack
              direction={isSmall ? "row" : "row"}
              spacing={1}
              alignItems="center"
              justifyContent="center"
              sx={{ "& .MuiButton-root": { minWidth: "auto", px: 1 } }}
            >
              {isSmall ? (
                <>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => onEdit(row)}
                    aria-label="edit"
                  >
                    <PencilSimpleIcon size={18} />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(String(row.id))}
                    aria-label="delete"
                  >
                    <TrashIcon size={18} />
                  </IconButton>
                </>
              ) : (
                <>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    onClick={() => onEdit(row)}
                    startIcon={<PencilSimpleIcon size={16} />}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => onDelete(String(row.id))}
                    startIcon={<TrashIcon size={16} />}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    Delete
                  </Button>
                </>
              )}
            </Stack>
          </Box>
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
        autoHeight
        disableSelectionOnClick
      />
    </div>
  );
}
