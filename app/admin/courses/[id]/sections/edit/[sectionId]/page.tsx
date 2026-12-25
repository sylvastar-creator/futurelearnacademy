"use client";

import {

useEffect,

useState,

} from "react";

import {

useParams,

useRouter,

} from "next/navigation";

import CourseSectionForm from "@/components/admin/CourseSectionForm";

import {

getSection,

updateSection,

} from "@/lib/firestore/courseSectionService";

export default function EditSectionPage() {

  const params = useParams();

  const router = useRouter();

  const courseId = params.id as string;

  const sectionId = params.sectionId as string;

  const [section, setSection] = useState<any>();

  useEffect(() => {

    async function load() {

      const data = await getSection(sectionId);

      setSection(data);

    }

    load();

  }, []);

  async function save(data: any) {

    await updateSection(sectionId, data);

    router.push(

      `/admin/courses/${courseId}/sections`

    );

  }

  if (!section)

    return <p>Loading...</p>;

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">

        Edit Section

      </h1>

      <CourseSectionForm

        initialData={section}

        onSubmit={save}

      />

    </div>

  );

}