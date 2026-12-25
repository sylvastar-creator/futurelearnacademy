type Props = {
    progress: number;
};

export default function ProgressCard({
    progress,
}: Props) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="font-bold mb-3">
                Course Progress
            </h2>

            <div className="w-full bg-gray-200 rounded-full h-4">

                <div
                    className="bg-cyan-600 h-4 rounded-full"
                    style={{
                        width: `${progress}%`,
                    }}
                />

            </div>

            <p className="mt-3 font-semibold">
                {progress}% Completed
            </p>

        </div>

    );

}