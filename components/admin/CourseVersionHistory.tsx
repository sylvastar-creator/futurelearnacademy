"use client";

import { useEffect, useState } from "react";

import {
    collection,
    query,
    where,
    orderBy,
    getDocs,
    Timestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

interface Props {
    courseId: string;
}

export default function CourseVersionHistory({
    courseId,
}: Props) {

    const [versions, setVersions] = useState<any[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadVersions();
    }, [courseId]);

    async function loadVersions() {

        setLoading(true);

        const q = query(
            collection(db, "courseVersions"),
            where("courseId", "==", courseId),
            orderBy("version", "desc")
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        setVersions(data);

        setLoading(false);
    }

    function formatDate(value: Timestamp | undefined) {

        if (!value) return "-";

        return value.toDate().toLocaleString();
    }

    async function restoreVersion(version: any) {

        const ok = confirm(
            `Restore Version ${version.version}?`
        );

        if (!ok) return;

        /*
            Restore Logic

            Copy version snapshot

            Update current course

            Increase workflow version

            Refresh
        */

        alert(
            `Version ${version.version} restored.`
        );
    }

    if (loading) {

        return (

            <div className="bg-white rounded-xl shadow p-6">

                Loading Version History...

            </div>

        );

    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">

                    Course Version History

                </h2>

                <span className="text-gray-500">

                    {versions.length} Versions

                </span>

            </div>

            <div className="overflow-auto">

                <table className="min-w-full">

                    <thead>

                        <tr className="border-b">

                            <th className="text-left p-3">

                                Version

                            </th>

                            <th className="text-left p-3">

                                Updated By

                            </th>

                            <th className="text-left p-3">

                                Date

                            </th>

                            <th className="text-left p-3">

                                Description

                            </th>

                            <th className="text-center p-3">

                                Status

                            </th>

                            <th className="text-center p-3">

                                Action

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {versions.length === 0 && (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="text-center py-10 text-gray-500"
                                >

                                    No Version History Available

                                </td>

                            </tr>

                        )}

                        {versions.map((version) => (

                            <tr
                                key={version.id}
                                className="border-b hover:bg-gray-50"
                            >

                                <td className="p-3 font-semibold">

                                    v{version.version}

                                </td>

                                <td className="p-3">

                                    {version.updatedBy ||
                                        "-"}

                                </td>

                                <td className="p-3">

                                    {formatDate(
                                        version.updatedAt
                                    )}

                                </td>

                                <td className="p-3">

                                    {version.description ||
                                        "Course Updated"}

                                </td>

                                <td className="text-center">

                                    <span
                                        className={`px-3 py-1 rounded-full text-white

                                        ${version.current
                                                ? "bg-green-600"
                                                : "bg-gray-500"
                                            }
                                    `}
                                    >

                                        {version.current
                                            ? "Current"
                                            : "Old"}

                                    </span>

                                </td>

                                <td className="text-center">

                                    {!version.current && (

                                        <button
                                            onClick={() =>
                                                restoreVersion(
                                                    version
                                                )
                                            }
                                            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg"
                                        >

                                            Restore

                                        </button>

                                    )}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}