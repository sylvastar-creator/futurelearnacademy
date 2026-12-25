"use client";

import { useEffect, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import CourseCategoryForm from "@/components/admin/CourseCategoryForm";

import {
  getCategory,
  updateCategory,
} from "@/lib/firestore/courseCategoryService";

export default function EditCategoryPage() {

  const params = useParams();

  const router = useRouter();

  const [category, setCategory] = useState<any>();

  useEffect(() => {

    async function load() {

      const data = await getCategory(
        params.id as string
      );

      setCategory(data);

    }

    load();

  }, [params.id]);

  async function save(data: any) {

    await updateCategory(
      params.id as string,
      data
    );

    router.push("/admin/course-categories");

  }

  if (!category)
    return <p>Loading...</p>;

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">

        Edit Course Category

      </h1>

      <CourseCategoryForm
        initialData={category}
        onSubmit={save}
      />

    </div>

  );

}