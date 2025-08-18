/* eslint-disable @typescript-eslint/no-explicit-any */
import SingleImageUploader from "@/components/SingleImageUploader";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

interface UpdateDivisionModalProps {
  division?: {
    _id: string;
    name: string;
    description?: string;
    thumbnail?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}

export function UpdateDivisionModal({ division, isOpen, onClose, onSubmit }: UpdateDivisionModalProps) {
  const [image, setImage] = useState<File | null>(null);

  const form = useForm({
    defaultValues: {
      name: division?.name || "",
      description: division?.description || "",
    },
  });

  useEffect(() => {
    form.reset({
      name: division?.name || "",
      description: division?.description || "",
    });
  }, [division , form]);

  const handleSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    if (image) {
      formData.append("file", image);
    }
    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Division</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form
            className="space-y-5"
            id="update-division"
            onSubmit={form.handleSubmit(handleSubmit)}
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Division Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Division Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Division Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>

          {/* Existing Image Preview */}
          {division?.thumbnail && !image && (
            <div className="mb-4">
              <p className="text-sm mb-2">Current Thumbnail:</p>
              <img
                src={division.thumbnail}
                alt={division.name}
                className="w-40 h-24 object-cover rounded border"
              />
            </div>
          )}

          <SingleImageUploader onChange={setImage} />
        </Form>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit" form="update-division">
            Update Division
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
