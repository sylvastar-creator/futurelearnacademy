"use client";

import { useParams, useRouter } from "next/navigation";

import CourseSectionForm from "@/components/admin/CourseSectionForm";

import {

createSection,

} from "@/lib/firestore/courseSectionService";

export default function AddSectionPage() {

  const router = useRouter();

  const params = useParams();

  const courseId = params.id as string;

  async function save(data: any) {

    await createSection({

      ...data,

      courseId,

    });

    router.push(

      `/admin/courses/${courseId}/sections`

    );

  }

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">

        Add Section

      </h1>

      <CourseSectionForm

        onSubmit={save}

      />

    </div>

  );

}