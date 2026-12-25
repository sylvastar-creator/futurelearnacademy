"use client";

import { useState } from "react";

interface Props {
  initialData?: any;
  onSubmit: (data: any) => void;
}

export default function CourseCategoryForm({
  initialData,
  onSubmit,
}: Props) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    icon: initialData?.icon || "",
    banner: initialData?.banner || "",
    parentCategory: initialData?.parentCategory || "",
    sortOrder: initialData?.sortOrder || 1,
    active: initialData?.active ?? true,
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
  });

  function handleChange(e: any) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function submit(e: any) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-xl shadow p-8 space-y-5"
    >
      <input
        name="name"
        placeholder="Category Name"
        className="border p-3 w-full rounded"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="slug"
        placeholder="Slug"
        className="border p-3 w-full rounded"
        value={form.slug}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        className="border p-3 w-full rounded"
        rows={4}
        value={form.description}
        onChange={handleChange}
      />

      <input
        name="icon"
        placeholder="Icon URL"
        className="border p-3 w-full rounded"
        value={form.icon}
        onChange={handleChange}
      />

      <input
        name="banner"
        placeholder="Banner URL"
        className="border p-3 w-full rounded"
        value={form.banner}
        onChange={handleChange}
      />

      <input
        name="parentCategory"
        placeholder="Parent Category"
        className="border p-3 w-full rounded"
        value={form.parentCategory}
        onChange={handleChange}
      />

      <input
        type="number"
        name="sortOrder"
        placeholder="Sort Order"
        className="border p-3 w-full rounded"
        value={form.sortOrder}
        onChange={handleChange}
      />

      <input
        name="seoTitle"
        placeholder="SEO Title"
        className="border p-3 w-full rounded"
        value={form.seoTitle}
        onChange={handleChange}
      />

      <textarea
        rows={3}
        name="seoDescription"
        placeholder="SEO Description"
        className="border p-3 w-full rounded"
        value={form.seoDescription}
        onChange={handleChange}
      />

      <label className="flex gap-3 items-center">
        <input
          type="checkbox"
          name="active"
          checked={form.active}
          onChange={handleChange}
        />
        Active
      </label>

      <button
        className="bg-cyan-600 text-white px-8 py-3 rounded-lg"
      >
        Save Category
      </button>
    </form>
  );
}