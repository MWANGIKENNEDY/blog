"use client";

import React, {  useTransition } from "react";
import { Button } from "../ui/button";
import { TrashIcon } from "lucide-react";
import { deletePost } from "@/actions/post";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const PostDeleteButton = ({ postId }: { postId: string }) => {


  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  const deleteHandler = () => {
    startTransition(async () => {
      try {
        const res = await deletePost(postId);

        if (res.success) {
          toast.success("Post deleted!");
          router.push("/");
          router.refresh();
        } else {
          toast.error(res.message || "Failed to delete post.");
        }
      } catch (error) {
        console.log(error)
        toast.error("There was an error deleting that post");
      } 
    });
  };
  return (
    <>
      <Button
      disabled={isPending}
        variant="destructive"
        size="sm"
        className=" cursor-pointer"
        onClick={deleteHandler}
      >
        <TrashIcon />
        { isPending ? "Deleting..." : "Delete" }
      </Button>
    </>
  );
};

export default PostDeleteButton;