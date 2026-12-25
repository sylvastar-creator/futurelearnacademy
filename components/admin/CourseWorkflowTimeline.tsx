"use client";

import { useEffect, useState } from "react";

import { getWorkflow } from "@/lib/firestore/courseWorkflowService";

interface Props {
    courseId: string;
}

interface TimelineEvent {
    title: string;
    date?: any;
    completed: boolean;
}

export default function CourseWorkflowTimeline({
    courseId,
}: Props) {

    const [events, setEvents] = useState<TimelineEvent[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadWorkflow();

    }, [courseId]);

    async function loadWorkflow() {

        setLoading(true);

        const workflow = await getWorkflow(courseId);

        if (!workflow) {

            setLoading(false);

            return;

        }

        const timeline: TimelineEvent[] = [

            {
                title: "Draft",
                completed: true,
                date: workflow.createdAt,
            },

            {
                title: "Submitted For Review",
                completed:
                    workflow.status !== "Draft",
                date: workflow.updatedAt,
            },

            {
                title: "Approved",
                completed: [
                    "Approved",
                    "Published",
                    "Archived",
                    "Unpublished",
                ].includes(workflow.status),
                date: workflow.updatedAt,
            },

            {
                title: "Published",
                completed: [
                    "Published",
                    "Archived",
                    "Unpublished",
                ].includes(workflow.status),
                date: workflow.publishDate,
            },

            {
                title: "Archived",
                completed:
                    workflow.status === "Archived",
                date: workflow.archiveDate,
            },

        ];

        setEvents(timeline);

        setLoading(false);

    }

    function formatDate(value: any) {

        if (!value) return "";

        try {

            return value
                .toDate()
                .toLocaleString();

        } catch {

            return "";

        }

    }

    if (loading) {

        return (

            <div className="bg-white rounded-xl shadow p-6">

                Loading Timeline...

            </div>

        );

    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-8">

                Workflow Timeline

            </h2>

            <div className="relative">

                <div className="absolute left-5 top-0 bottom-0 w-1 bg-gray-300"></div>

                {events.map((event, index) => (

                    <div
                        key={index}
                        className="relative flex items-start mb-10"
                    >

                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold z-10

                            ${
                                event.completed
                                    ? "bg-green-600"
                                    : "bg-gray-400"
                            }
                        `}
                        >

                            {event.completed ? "✓" : ""}

                        </div>

                        <div className="ml-6">

                            <h3 className="text-lg font-semibold">

                                {event.title}

                            </h3>

                            <p className="text-gray-500 mt-1">

                                {event.completed
                                    ? "Completed"
                                    : "Pending"}

                            </p>

                            {event.date && (

                                <p className="text-sm text-gray-400 mt-1">

                                    {formatDate(event.date)}

                                </p>

                            )}

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}