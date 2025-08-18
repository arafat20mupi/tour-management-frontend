/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AddDivisionModal } from "@/components/modules/Admin/Division/AddDivisionModal";
import { UpdateDivisionModal } from "@/components/modules/Admin/Division/updateDivisionModel";
import { DeleteConfirmation } from "@/components/DeleteConfirmation";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { toast } from "sonner";
import { useState } from "react";
import {
  useGetDivisionsQuery,
  useRemoveDevisionsMutation,
  useUpdateDivisionMutation,
} from "@/redux/features/division/division.api";

export default function AddDivision() {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data } = useGetDivisionsQuery({ page: currentPage, limit });
  const [removeDivision] = useRemoveDevisionsMutation();
  const [updateDivision] = useUpdateDivisionMutation();

  const [selectedDivision, setSelectedDivision] = useState<any>(null);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);

  // Remove division
  const handleRemoveDivision = async (id: string) => {
    const toastId = toast.loading("Removing...");
    try {
      const res = await removeDivision(id).unwrap();
      if (res.success) toast.success("Removed", { id: toastId });
    } catch (err) {
      toast.error("Failed to remove", { id: toastId });
      console.error(err);
    }
  };

  // Update division
  const handleUpdateDivision = async (formData: FormData) => {
    if (!selectedDivision?._id) return;
    const toastId = toast.loading("Updating...");
    try {
      await updateDivision({ id: selectedDivision._id, formData }).unwrap();
      toast.success("Division updated", { id: toastId });
      setUpdateModalOpen(false);
      setSelectedDivision(null);
    } catch (err) {
      toast.error("Update failed", { id: toastId });
      console.error(err);
    }
  };


  const totalPage = data?.meta?.totalPage || 1;

  return (
    <div className="w-full max-w-7xl mx-auto px-5">
      <div className="flex justify-between my-8">
        <h1 className="text-xl font-semibold">Division Management</h1>
        <AddDivisionModal />
      </div>

      <div className="border border-muted rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Thumbnail</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data?.data?.map((division: any) => (
              <TableRow key={division._id}>
                <TableCell>{division.name}</TableCell>
                <TableCell>{division.slug}</TableCell>
                <TableCell>
                  {division.thumbnail && (
                    <img
                      src={division.thumbnail}
                      alt={division.name}
                      className="w-20 h-12 object-cover rounded"
                    />
                  )}
                </TableCell>
                <TableCell>{division.description}</TableCell>
                <TableCell className="flex justify-end gap-2">
                  {/* Open Update Modal */}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedDivision(division);
                      setUpdateModalOpen(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4 mr-1" />
                    Update
                  </Button>

                  {/* Delete Division */}
                  <DeleteConfirmation
                    onConfirm={() => handleRemoveDivision(division._id)}
                  >
                    <Button size="sm" variant="destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </DeleteConfirmation>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPage > 1 && (
        <div className="flex justify-end mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev))
                  }
                  className={currentPage === 1 ? "opacity-50 pointer-events-none" : ""}
                />
              </PaginationItem>

              {Array.from({ length: totalPage }, (_, i) => i + 1).map((page) => (
                <PaginationItem key={page} onClick={() => setCurrentPage(page)}>
                  <PaginationLink isActive={currentPage === page}>{page}</PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage((prev) => (prev < totalPage ? prev + 1 : prev))
                  }
                  className={currentPage === totalPage ? "opacity-50 pointer-events-none" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Update Division Modal */}
      {selectedDivision && (
        <UpdateDivisionModal
          division={selectedDivision}
          isOpen={updateModalOpen}
          onClose={() => setUpdateModalOpen(false)}
          onSubmit={handleUpdateDivision}
        />

      )}
    </div>
  );
}
