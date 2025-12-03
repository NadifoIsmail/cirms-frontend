import React, { useEffect, useRef, useState } from "react";
import "../styles/DragDrop.scss";

export default function DragDrop({ setFormData, formData }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [dragText, setDragText] = useState("Drag & Drop");
  const [previewUrl, setPreviewUrl] = useState("");

  const fileInputRef = useRef(null);

  const validExtensions = ["image/jpeg", "image/jpg", "image/png"];

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
    setDragText(" Release to Upload");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    setDragText("Drag & Drop");
  };

  // processFile returns a Promise that resolves when FileReader finishes,
  // so the caller can await the result (file + dataURL).
  const processFile = (selectedFile) => {
    return new Promise((resolve, reject) => {
      const fileType = selectedFile.type;
      if (!validExtensions.includes(fileType)) {
        alert("Please select a valid image file (JPEG, JPG, PNG)");
        reject(new Error("invalid file type"));
        return;
      }

      const fileReader = new FileReader();
      fileReader.onload = () => {
        const dataUrl = fileReader.result;
        // update state and resolve with values (so caller can log/use them immediately)
        setFormData((prev) => ({ ...prev, image_file: selectedFile }));
        setPreviewUrl(dataUrl);
        resolve({ previewUrl: dataUrl });
      };
      fileReader.onerror = (err) => {
        reject(err);
      };
      fileReader.readAsDataURL(selectedFile);
    });
  };

  // handleDrop awaits processFile and logs real values returned from it.
  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragActive(false);
    setDragText("Drag & Drop");

    const droppedFile =
      (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) ||
      null;

    if (droppedFile) {
      try {
        const { file: f, previewUrl: url } = await processFile(droppedFile);
        // log the actual file & preview returned by processFile
        console.log("dropped file (returned):", f);
        console.log("previewUrl (returned):", url);
      } catch (err) {
        console.error("processFile error:", err);
      }
    }
  };
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (e) => {
    const selectedFile =
      (e.target && e.target.files && e.target.files[0]) || null;
    if (selectedFile) {
      try {
        await processFile(selectedFile);
      } catch (error) {
        console.error("error selecting file:", error);
      }
    }
  };

  useEffect(() => {
    if(formData.image_file === null){
      setPreviewUrl("")
    }
  },[formData])

  return (
    <div className="dragdrop-container">
      <div
        className={`drag-area ${isDragActive ? "active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {previewUrl ? (
          <div className="preview">
            <img src={previewUrl} alt="preview" />
          </div>
        ) : (
          <div className="text-section">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              id="Image--Streamline-Font-Awesome"
              height="20"
              width="20"
            >
              <desc>Image Streamline Icon: https://streamlinehq.com</desc>
              <path
                d="M0 3.75c0 -1.37890625 1.12109375 -2.5 2.5 -2.5h15c1.37890625 0 2.5 1.12109375 2.5 2.5v12.5c0 1.37890625 -1.12109375 2.5 -2.5 2.5H2.5c-1.37890625 0 -2.5 -1.12109375 -2.5 -2.5V3.75zm12.6484375 4.16015625c-0.17578125 -0.2578125 -0.46484375 -0.41015625 -0.7734375 -0.41015625s-0.6015625 0.15234375 -0.7734375 0.41015625l-3.3984375 4.984375 -1.03515625 -1.29296875c-0.1796875 -0.22265625 -0.44921875 -0.3515625 -0.73046875 -0.3515625s-0.5546875 0.12890625 -0.73046875 0.3515625l-2.5 3.125c-0.2265625 0.28125 -0.26953125 0.66796875 -0.11328125 0.9921875S3.078125 16.25 3.4375 16.25h13.125c0.34765625 0 0.66796875 -0.19140625 0.828125 -0.5s0.140625 -0.6796875 -0.0546875 -0.96484375l-4.6875 -6.875zM4.375 7.5a1.875 1.875 0 1 0 0 -3.75 1.875 1.875 0 1 0 0 3.75z"
                fill="#333333"
                strokeWidth="0.0391"
              ></path>
            </svg>
            <div className="header">{dragText}</div>
            <span>Or</span>
            <button
              type="button"
              className="button"
              onClick={handleButtonClick}
            >
              Click to Upload
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="input"
              hidden
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleFileSelect}
            />

            <span className="support">Supports: JPEG, JPG, PNG </span>
          </div>
        )}
      </div>
    </div>
  );
}
