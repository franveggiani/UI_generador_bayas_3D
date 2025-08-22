import React, { useState } from "react";
import { DataContext } from "../context/DataContext";
import InputGroup from "../components/InputGroup";

function UploadPage() {
  // DataContext para guardar los ids de los tasks
  const { data, setData } = React.useContext(DataContext);

  // useState para guardar los videos
  const [videos, setVideos] = useState([]);

  const handleVideosChange = (e) => {
    setVideos(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    videos.forEach((video) => formData.append("videos", video));

    const dists_list = [
      e.target.dist_min.value,
      e.target.dist_max.value,
      e.target.dist_step.value,
    ];

    formData.append("num_processes", e.target.num_processes.value);
    formData.append("factor_lentitud", e.target.factor_lentitud.value);
    formData.append("bayas_thresh", e.target.bayas_thresh.value);
    formData.append("qr_thresh", e.target.qr_thresh.value);
    formData.append("cant_nubes", e.target.cant_nubes.value);
    formData.append("calib_file", e.target.calib_file.value);
    formData.append("qr_dist", e.target.qr_dist.value);
    formData.append("dists_list", JSON.stringify(dists_list));
    formData.append("num_points", e.target.num_points.value);
    formData.append("umbral_triangulacion", e.target.umbral_triangulacion.value);
    formData.append("max_workers_triangulacion", e.target.max_workers_triangulacion.value);
    formData.append("generar_video_qr", e.target.generar_video_qr.checked);

    try {
      const response = await fetch("http://localhost:8000/upload_videos", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Error al enviar");
      }

      const data = await response.json();
      setData(data);
      console.log("Respuesta del backend:", data);
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form
        className="bg-white shadow-md rounded px-10 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl text-black mb-5">
          Parámetros de procesamiento
        </h2>
        <div className="grid grid-cols-2 gap-x-5 gap-y-6">
          <InputGroup
            id="num_processes"
            label="Cantidad de procesos"
            type="number"
            step="1"
            placeholder="Cantidad de procesos"
          />
          <InputGroup
            id="factor_lentitud"
            label="Factor de lentitud"
            type="number"
            step="any"
            placeholder="Factor de lentitud"
          />
          <InputGroup
            id="bayas_thresh"
            label="Umbral de bayas"
            type="number"
            step="any"
            placeholder="Umbral de bayas"
          />
          <InputGroup
            id="qr_thresh"
            label="Umbral de códigos QR"
            type="number"
            step="any"
            placeholder="Umbral de códigos QR"
          />
          <InputGroup
            id="cant_nubes"
            label="Cantidad de nubes"
            type="number"
            step="1"
            placeholder="Cantidad de nubes"
          />
          <InputGroup
            id="calib_file"
            label="Archivo de calibración (.yaml)"
            type="text"
            step="any"
            placeholder="Archivo de calibración"
          />
          <InputGroup
            id="qr_dist"
            label="Distancia QR"
            type="number"
            step="any"
            placeholder="Distancia QR"
          />
          <InputGroup
            id="num_points"
            label="Cantidad de puntos"
            type="number"
            step="1"
            placeholder="Cantidad de puntos"
          />
          <InputGroup
            id="umbral_triangulacion"
            label="Umbral de triangulación"
            type="number"
            step="any"
            placeholder="Umbral de triangulación"
          />
          <InputGroup
            id="max_workers_triangulacion"
            label="Workers en triangulación"
            type="number"
            step="1"
            placeholder="Workers en triangulación"
          />

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Distancias de triangulación
            </label>

            <div className="grid grid-cols-3 gap-2">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="number"
                placeholder="Min"
                id="dist_min"
              />
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="number"
                placeholder="Max"
                id="dist_max"
              />
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="number"
                placeholder="Salto"
                id="dist_step"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 mt-6">
          <input
            id="generar_video_qr"
            type="checkbox"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="generar_video_qr" className="text-gray-700 text-sm">
            Generar video QR detector
          </label>
        </div>

        <div className="mt-6">
          <label
            htmlFor="video-upload"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Subir videos MP4
          </label>

          <input
            id="video-upload"
            type="file"
            accept="video/*"
            multiple
            onChange={handleVideosChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
               file:rounded-full file:border-0
               file:text-sm file:font-semibold
               file:bg-blue-50 file:text-blue-700
               hover:file:bg-blue-100"
          />

          {videos.length > 0 && (
            <ul className="mt-2 list-disc list-inside text-gray-700 text-sm">
              {videos.map((file, idx) => (
                <li key={idx}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between mt-8">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Generar modelos
          </button>
        </div>
      </form>
      <p className="text-center text-gray-500 text-xs">
        &copy;2020 Acme Corp. All rights reserved.
      </p>

      {data && data.map((task) => <p key={task}>{task}</p>)}
    </div>
  );
}

export default UploadPage;
