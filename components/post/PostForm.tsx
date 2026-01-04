"use client";
import React, { useTransition } from "react";

import { z } from "zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPost, updatePost } from "@/actions/post";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const PostFormSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 2 characters long")
    .max(255, "Title must be less than 255 characters"),
  description: z
    .string()
    .min(5, "Description must be at least 2 characters long")
    .max(255, "Title must be less than 255 characters"),
  content: z.string().min(3, "Content must be at least 2 characters long"),
});

type PostFormData = z.infer<typeof PostFormSchema>;

const PostForm = ({
  isEditing,
  post,
}: {
  isEditing?: boolean;
  post?: PostFormData & { id: string,slug:string };
}) => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(PostFormSchema),
    defaultValues:
      isEditing && post
        ? {
            title: post.title,
            description: post.description,
            content: post.content,
          }
        : {
            title: "",
            description: "",
            content: "",
          },
  });

  const [isPending, startTransition] = useTransition();

  const onFormSubmit = async (data: PostFormData) => {
    console.log(data);

    startTransition(async () => {
      try {
        const formData = new FormData();

        formData.append("title", data.title);
        formData.append("description", data.description);

        formData.append("content", data.content);

        console.log(formData);

        let res;

        if (isEditing && post) {
          res = await updatePost(post.id, formData);
        } else {
          res = await createPost(formData);
        }

        if (res.success) {
          toast(`Post ${isEditing ? "edited" : "created"} successfully`);
          router.refresh();
          router.push("/");
        } else {
          toast(res.message);
        }
      } catch (error) {
        console.log(error)
        toast("Failed to create post. Kindly try again!");
      }
    });
  };
  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className=" space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          disabled={isPending}
          id="title"
          placeholder="Enter post title"
          {...register("title")}
        />
        {errors?.title && (
          <p className="text-xs text-red-500">{errors?.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          disabled={isPending}
          id="description"
          placeholder="Enter post description"
          {...register("description")}
        />
        {errors?.description && (
          <p className="text-xs text-red-500">{errors?.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>

        <Textarea
          disabled={isPending}
          id="content"
          placeholder="Enter post content"
          {...register("content")}
          className=" min-h-[250px] resize-none"
        />
        {errors?.content && (
          <p className="text-xs text-red-500">{errors?.content.message}</p>
        )}
      </div>

      <Button disabled={isPending} type="submit">
        {isPending
          ? "Submitting Post..."
          : isEditing
          ? "Update Post"
          : "Create Post"}
      </Button>
    </form>
  );
};

export default PostForm;