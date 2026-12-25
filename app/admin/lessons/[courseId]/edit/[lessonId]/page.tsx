"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getLesson, updateLesson } from "@/lib/firestore/lessonService";

type LessonForm = { title:string; description:string; videoUrl:string; pdfUrl:string; duration:string; order:string; freePreview:boolean };
const blank: LessonForm = { title:"", description:"", videoUrl:"", pdfUrl:"", duration:"", order:"1", freePreview:false };

export default function EditLessonPage() {
  const { courseId, lessonId } = useParams<{courseId:string; lessonId:string}>();
  const router = useRouter();
  const [lesson,setLesson] = useState<LessonForm>(blank);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [error,setError] = useState("");
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const row = await getLesson(courseId,lessonId) as Record<string,unknown>|null;
        if (!row) { if(live) setError("Lesson not found."); return; }
        if(live) setLesson({title:String(row.title??""),description:String(row.description??""),videoUrl:String(row.videoUrl??""),pdfUrl:String(row.pdfUrl??""),duration:String(row.duration??""),order:String(row.order??1),freePreview:Boolean(row.freePreview)});
      } catch(e) { console.error(e); if(live) setError("Unable to load this lesson."); }
      finally { if(live) setLoading(false); }
    })();
    return () => { live=false; };
  },[courseId,lessonId]);
  function change<K extends keyof LessonForm>(key:K,value:LessonForm[K]) { setLesson(old=>({...old,[key]:value})); }
  async function save(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    if(!lesson.title.trim()) { setError("Lesson title is required."); return; }
    setSaving(true);
    try { await updateLesson(courseId,lessonId,{...lesson,order:Math.max(1,Number(lesson.order)||1)}); alert("Lesson updated successfully."); router.push(`/admin/lessons/${courseId}`); router.refresh(); }
    catch(err) { console.error(err); setError("Unable to save lesson changes."); }
    finally { setSaving(false); }
  }
  if(loading) return <div className="mx-auto max-w-4xl p-10 text-center">Loading lesson...</div>;
  return <main className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow md:p-8">
    <h1 className="mb-2 text-3xl font-bold">Edit Lesson</h1><p className="mb-7 text-gray-500">Update lesson content and learning settings.</p>
    {error && <p className="mb-5 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
    <form onSubmit={save} className="space-y-5">
      <label className="block">Lesson Title *<input required value={lesson.title} onChange={e=>change("title",e.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>
      <label className="block">Description<textarea value={lesson.description} onChange={e=>change("description",e.target.value)} className="mt-2 h-32 w-full rounded-lg border p-3" /></label>
      <label className="block">Video URL<input type="url" value={lesson.videoUrl} onChange={e=>change("videoUrl",e.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>
      <label className="block">PDF / Resource URL<input type="url" value={lesson.pdfUrl} onChange={e=>change("pdfUrl",e.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>
      <div className="grid gap-5 md:grid-cols-2"><label>Duration<input value={lesson.duration} onChange={e=>change("duration",e.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label><label>Lesson Order<input type="number" min="1" value={lesson.order} onChange={e=>change("order",e.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label></div>
      <label className="flex items-center gap-3"><input type="checkbox" checked={lesson.freePreview} onChange={e=>change("freePreview",e.target.checked)} />Free Preview</label>
      <div className="flex justify-end gap-3 border-t pt-5"><button type="button" onClick={()=>router.back()} disabled={saving} className="rounded-lg border px-6 py-3">Cancel</button><button disabled={saving} className="rounded-lg bg-green-600 px-7 py-3 text-white disabled:opacity-50">{saving?"Saving...":"Update Lesson"}</button></div>
    </form>
  </main>;
}
