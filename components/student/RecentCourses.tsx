"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {onAuthStateChanged} from "firebase/auth";
import {auth} from "@/lib/firebase";
import {getMyCourses} from "@/lib/firestore/enrollmentService";
import {getCompletedLessons} from "@/lib/firestore/progressService";
import {getLessons} from "@/lib/firestore/lessonService";
type CourseCard={id:string;title:string;progress:number};
export default function RecentCourses(){const [courses,setCourses]=useState<CourseCard[]>([]);const [loading,setLoading]=useState(true);const [message,setMessage]=useState("");
 useEffect(()=>{let live=true;async function load(uid:string){try{const enrollments=await getMyCourses(uid) as Array<Record<string,unknown>>;const results=await Promise.all(enrollments.map(async enrollment=>{const courseId=String(enrollment.courseId??"");if(!courseId)return null;const [lessons,completed]=await Promise.all([getLessons(courseId),getCompletedLessons(uid,courseId)]);return {id:courseId,title:String(enrollment.courseTitle??enrollment.title??"Untitled Course"),progress:lessons.length?Math.min(100,Math.round(completed.length/lessons.length*100)):0};}));if(live){const valid=results.filter((course):course is CourseCard=>course!==null);setCourses(valid);setMessage(valid.length?"":"You have not enrolled in any courses yet.");}}catch(e){console.error(e);if(live)setMessage("Unable to load your courses. Please try again later.");}finally{if(live)setLoading(false);}}
 const unsubscribe=onAuthStateChanged(auth,user=>{if(!user){setCourses([]);setMessage("Please log in to view your courses.");setLoading(false);}else{setLoading(true);void load(user.uid);}});return()=>{live=false;unsubscribe();};},[]);
 if(loading)return <div className="mt-10">Loading courses...</div>;return <section className="mt-10"><h2 className="mb-6 text-2xl font-bold">Recently Accessed Courses</h2>{!courses.length?<div className="rounded-xl bg-white p-8 text-gray-500 shadow">{message||"No enrolled courses found."}</div>:<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{courses.map(course=><article key={course.id} className="rounded-xl bg-white p-6 shadow-lg"><h3 className="text-xl font-semibold">{course.title}</h3><div className="mt-5 flex justify-between text-sm"><span>Course progress</span><strong>{course.progress}%</strong></div><div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-200"><div className="h-full rounded-full bg-cyan-600" style={{width:`${course.progress}%`}} /></div><Link href={`/learn/${course.id}`} className="mt-6 inline-flex rounded-lg bg-cyan-600 px-5 py-2.5 font-semibold text-white">Continue Learning</Link></article>)}</div>}</section>;
}
