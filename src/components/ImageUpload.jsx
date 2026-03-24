import { useState, useEffect } from "react";

function ImageUpload({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");

  // ✅ Validate file
  const validateFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      return "Please select a valid image file (jpeg, png, webp, gif)";
    }

    if (file.size > maxSize) {
      return `File size must be under 5MB. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB`;
    }

    return null;
  };

  // ✅ Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    setError("");

    // Clean old preview
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const newPreview = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(newPreview);
  };

  // ✅ Cleanup memory
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    onUpload(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px" }}>
      
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Preview */}
      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          style={{
            width: "200px",
            height: "200px",
            objectFit: "cover",
            marginTop: "10px",
            display: "block"
          }}
        />
      )}

      <button
        type="submit"
        disabled={!selectedFile || error}
        style={{ marginTop: "10px" }}
      >
        Upload
      </button>

    </form>
  );
}

export default ImageUpload;