import { useState } from "react";

function ProcessingStatusPage() {
  const mock_response = [
    {
      video: "VID_0148435498_5",
      tasks: {
        task_01: "done",
        task_02: "processing",
        task_03: "done",
        task_04: "error",
      },
    },
    {
      video: "VID_02",
      tasks: {
        task_01: "processing",
        task_02: "processing",
        task_03: "done",
        task_04: "processing",
      },
    },
    {
      video: "VID_02",
      tasks: {
        task_01: "processing",
        task_02: "processing",
        task_03: "done",
        task_04: "processing",
      },
    },
    {
      video: "VID_02",
      tasks: {
        task_01: "processing",
        task_02: "processing",
        task_03: "done",
        task_04: "processing",
      },
    },
  ];

  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleSelect = (videoId) => {
    const video = mock_response.find((v) => v.video === videoId);
    setSelectedVideo(video);
  };

  const getStatusBadge = (status) => {
    const base = "px-2 py-1 rounded-full text-xs font-semibold";
    switch (status) {
      case "done":
        return `${base} bg-green-100 text-green-700`;
      case "processing":
        return `${base} bg-yellow-100 text-yellow-700`;
      case "error":
        return `${base} bg-red-100 text-red-700`;
      default:
        return `${base} bg-gray-100 text-gray-600`;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <aside className="w-2/4 bg-gray-800 text-gray-100 shadow-lg p-6 overflow-y-auto flex flex-col">
        <h2 className="text-xl font-extrabold mb-8 tracking-wide select-none">
          Videos
        </h2>
        <ul className="space-y-3 flex-grow">
          {mock_response.map((video) => (
            <li key={video.video}>
              <button
                onClick={() => setSelectedVideo(video)}
                className={`w-full text-left rounded-md px-5 py-3 font-semibold transition
              ${
                selectedVideo?.video === video.video
                  ? "bg-gray-300 text-white shadow-inner"
                  : "bg-gray-700 hover:bg-gray-600"
              }
            `}
                aria-pressed={selectedVideo?.video === video.video}
              >
                {video.video}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Panel derecho */}
      <main className="flex-1 bg-white flex justify-center p-10">
        {selectedVideo ? (
          <section className="max-w-5xl w-2xl">
            <h3 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">
              Tareas para{" "}
              <span className="bold text-gray-700">
                {selectedVideo.video}
              </span>
            </h3>

            <div className="bg-gray-50 rounded-xl shadow-md p-5 border border-gray-300">
              <ul className="divide-y divide-gray-300">
                {Object.entries(selectedVideo.tasks).map(([taskId, status]) => (
                  <li
                    key={taskId}
                    className="py-5 flex items-center justify-between"
                  >
                    <span className="text-lg font-medium text-gray-800">
                      {taskId}
                    </span>
                    <span
                      className={`${getStatusBadge(
                        status
                      )} px-3 py-1 rounded-full text-sm font-semibold`}
                    >
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : (
          <p className="text-xl text-gray-600 text-center select-none">
            Seleccioná un video para ver sus tareas.
          </p>
        )}
      </main>
    </div>
  );
}

export default ProcessingStatusPage;
