"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

import {
    getStudentNotifications,
    markNotificationRead,
} from "@/lib/firestore/studentService";

export default function StudentNotifications() {

    const [notifications, setNotifications] = useState<any[]>([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    async function loadNotifications() {

        const user = auth.currentUser;

        if (!user) return;

        const data = await getStudentNotifications(user.uid);

        setNotifications(data);

    }

    async function read(id: string) {

        await markNotificationRead(id);

        loadNotifications();

    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-8">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">

                    Notifications

                </h2>

                <span>

                    {notifications.length}

                </span>

            </div>

            <div className="space-y-4">

                {notifications.length === 0 && (

                    <div className="text-gray-500">

                        No Notifications

                    </div>

                )}

                {notifications.map((item) => (

                    <div
                        key={item.id}
                        className={`border rounded-lg p-5 ${item.read
                                ? "bg-white"
                                : "bg-cyan-50"
                            }`}
                    >

                        <div className="flex justify-between">

                            <div>

                                <h3 className="font-bold">

                                    {item.title}

                                </h3>

                                <p className="text-gray-500 mt-2">

                                    {item.message}

                                </p>

                            </div>

                            {!item.read && (

                                <button
                                    onClick={() => read(item.id)}
                                    className="bg-cyan-600 text-white px-4 py-2 rounded-lg"
                                >

                                    Mark Read

                                </button>

                            )}

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}