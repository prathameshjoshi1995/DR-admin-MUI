import { useState, useEffect } from "react";
import { MaterialReactTable } from "material-react-table";
import { Box, Button, Tooltip, IconButton, TextField, InputAdornment } from "@mui/material";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import { useOutletContext } from "react-router-dom";
import ViewIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import CopyIcon from "@mui/icons-material/CopyAll";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import DoneIcon from "@mui/icons-material/Done";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import Confirm from "../Confirm";

const DataTable = ({
  tableHeight,
  rows,
  columns,
  rowCount,
  pagination,
  setPagination,
  isPaginationEnabled,
  OnDragEnd,
  isRowOrderingEnabled,
  columnFilters,
  setColumnFilters,
  globalFilter,
  setGlobalFilter,
  isLoading,
  isRefetching,
  hideToolbars,
  handleEdit,
  handlePlay,
  handleCopy,
  handleDelete,
  handleView,
  handleBan,
  handleApprove,
  handleDeny,
  handleReload,
  handleDefaultPlan,
  handleSelectRow,
  handleSetResult,
  enableFullscreen = false,
}) => {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedData, setSelectedData] = useState();

  // Get fullscreen context if available
  const context = useOutletContext();
  const { toggleFullscreen, isFullscreen } = context || {};

  const handleConfirm = () => {
    setShowDialog(false);
    handleDelete(selectedData);
  };

  const MRTcolumns = columns.reduce(function (array, column) {
    {
      array.push({
        accessorKey: column.id.toString(),
        header: column.label,
        size: column.minWidth,
        enableColumnFilter: column.filter,
        muiTableBodyCellProps: {
          align: column.align,
          sx: { whiteSpace: column.whiteSpace ? "pre-wrap" : "none" },
        },
        Footer: () => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
            }}
          >
            {column.footer}
          </Box>
        ),
      });
    }

    return array;
  }, []);

  const MRTrows = rows.map((row) => {
    row["actions2"] = (
      <Box
        sx={{
          gap: "5px",
          alignItems: "center",
          justifyContent: "center",
          display: row["actions"] ? "flex" : "none",
        }}
      >
        <Tooltip title="View">
          <Button
            onClick={() => handleView(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "view")
                  ? "block"
                  : "none",
            }}
          >
            <ViewIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Copy">
          <Button
            onClick={() => handleCopy(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "copy")
                  ? "block"
                  : "none",
            }}
          >
            <CopyIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Edit">
          <Button
            onClick={() => handleEdit(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "edit")
                  ? "block"
                  : "none",
            }}
          >
            <EditIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Play Info">
          <Button
            onClick={() => handlePlay(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "play")
                  ? "block"
                  : "none",
            }}
          >
            <PlayCircleIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Delete">
          <Button
            onClick={async () => {
              await setSelectedData(row["data"]);
              setShowDialog(true);
            }}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "delete")
                  ? "block"
                  : "none",
            }}
          >
            <DeleteIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Ban / Unban">
          <Button
            onClick={() => handleBan(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "ban")
                  ? "block"
                  : "none",
            }}
          >
            <BlockIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Default">
          <Button
            onClick={() => handleDefaultPlan(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "default")
                  ? "block"
                  : "none",
            }}
          >
            <DoneIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Approve">
          <Button
            onClick={() => handleApprove(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "approve")
                  ? "block"
                  : "none",
            }}
          >
            <DoneIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Deny">
          <Button
            onClick={() => handleDeny(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "deny")
                  ? "block"
                  : "none",
            }}
          >
            <CloseIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Navigate">
          <Button
            onClick={() => handleSelectRow(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "navigate")
                  ? "block"
                  : "none",
            }}
          >
            <ArrowForwardIcon />
          </Button>
        </Tooltip>
        <Tooltip title="">
          <Button
            variant="contained"
            onClick={() => handleSetResult(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "setResult")
                  ? "block"
                  : "none",
            }}
          >
            Set Result
          </Button>
        </Tooltip>
      </Box>
    );

    return row;
  });

  // Fullscreen wrapper
  if (isFullscreen && enableFullscreen) {
    return (
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "background.default",
          zIndex: 9999,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MaterialReactTable
          columns={MRTcolumns ? MRTcolumns : []}
          data={MRTrows}
          enableStickyHeader={true}
          enableStickyFooter={true}
          enableColumnActions={false}
          enableSorting={false}
          enablePinning={true}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableHiding={true}
          enablePagination={isPaginationEnabled}
          enableRowOrdering={isRowOrderingEnabled}
          autoResetPageIndex={false}
          enableFilters={false}
          enableGlobalFilter={false}
          enableTopToolbar={hideToolbars ? !hideToolbars : true}
          enableBottomToolbar={hideToolbars ? !hideToolbars : true}
          initialState={{
            columnPinning: {},
            density: "compact",
          }}
          manualFiltering={isPaginationEnabled}
          manualPagination
          onColumnFiltersChange={setColumnFilters}
          onGlobalFilterChange={setGlobalFilter}
          onPaginationChange={setPagination}
          rowCount={rowCount}
          state={{
            columnFilters,
            globalFilter,
            isLoading,
            pagination,
            showProgressBars: isRefetching,
            showSkeletons: false,
          }}
          muiTableContainerProps={{
            sx: {
              height: "calc(100vh - 120px)", // Account for toolbar space
              overflow: "auto",
            },
          }}
          muiTableHeadCellProps={{
            align: "center",
          }}
          muiTableBodyCellProps={{
            align: "center",
          }}
          renderTopToolbarCustomActions={({ table }) => (
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <Tooltip arrow title="Reload">
                <IconButton onClick={handleReload}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <TextField
                placeholder="Search..."
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                variant="outlined"
                size="small"
                sx={{ minWidth: 200 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          )}
          renderToolbarInternalActions={({ table }) => (
            <Box sx={{ display: "flex", gap: 1 }}>
              <Tooltip arrow title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}>
                <IconButton onClick={toggleFullscreen}>
                  {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                </IconButton>
              </Tooltip>
            </Box>
        )}
        />
        <Confirm
          isOpen={showDialog}
          loading={false}
          title={`Delete Item`}
          content="Are you sure you want to delete this item?"
          onConfirm={handleConfirm}
          onClose={() => setShowDialog(false)}
          cancel={"Cancel"}
          confirm={"Confirm"}
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
      }}
    >
      <MaterialReactTable
        columns={MRTcolumns ? MRTcolumns : []}
        data={MRTrows}
        enableStickyHeader={true}
        enableStickyFooter={true}
        enableColumnActions={false}
        enableSorting={false}
        enablePinning={true}
        enableDensityToggle={false}
        enableFullScreenToggle={false}
        enableHiding={true}
        enablePagination={isPaginationEnabled}
        enableRowOrdering={isRowOrderingEnabled}
        autoResetPageIndex={false}
        enableFilters={false}
        enableGlobalFilter={false}
        enableTopToolbar={hideToolbars ? !hideToolbars : true}
        enableBottomToolbar={hideToolbars ? !hideToolbars : true}
        initialState={{
          columnPinning: {
            /*right: ['actions2']*/
          },
          density: "compact",
        }}
        manualFiltering={isPaginationEnabled}
        manualPagination
        onColumnFiltersChange={setColumnFilters}
        onGlobalFilterChange={setGlobalFilter}
        onPaginationChange={setPagination}
        rowCount={rowCount}
        state={{
          columnFilters,
          globalFilter,
          isLoading,
          pagination,
          showProgressBars: isRefetching,
          showSkeletons: false,
        }}
        muiTablePaperProps={{
          sx: {
            maxWidth: "100%",
            m: "auto",
            zIndex: 1,
            position: "relative",
          },
        }}
        muiTableContainerProps={{
          sx: {
            maxHeight: tableHeight ? tableHeight : "55vh",
            zIndex: 1,
            position: "relative",
          },
        }}
        muiTableHeadCellProps={{
          align: "center",
          sx: { zIndex: 1 },
        }}
        muiTableBodyCellProps={{
          align: "center",
          sx: { zIndex: 1 },
        }}
        muiTableBodyRowDragHandleProps={({ table }) => ({
          onDragEnd: () => {
            OnDragEnd(table);
          },
        })}
        renderTopToolbarCustomActions={() => {
          return (
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <Tooltip arrow title="Reload">
                <IconButton onClick={handleReload}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <TextField
                placeholder="Search..."
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                variant="outlined"
                size="small"
                sx={{ minWidth: 200 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          );
        }}
        renderToolbarInternalActions={({ table }) => (
          <Box sx={{ display: "flex", gap: 1 }}>
            {enableFullscreen && toggleFullscreen && (
              <Tooltip
                arrow
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              >
                <IconButton onClick={toggleFullscreen}>
                  {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                </IconButton>
              </Tooltip>
            )}
          </Box>
        )}
      />

      <Confirm
        isOpen={showDialog}
        loading={false}
        title={`Delete Item`}
        content="Are you sure you want to delete this item?"
        onConfirm={handleConfirm}
        onClose={() => {
          setShowDialog(false);
        }}
        cancel={"Cancel"}
        confirm={"Confirm"}
      />
    </Box>
  );
};

export default DataTable;
