import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type CSVFileImportProps = {
  url: string;
  title: string;
};

export default function CSVFileImport({ url, title }: CSVFileImportProps) {
  const [file, setFile] = React.useState<File | undefined>();
  const [isUploading, setIsUploading] = React.useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  };

  const removeFile = () => {
    setFile(undefined);
  };

  const uploadFile = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      console.log("Requesting presigned URL for", file.name);

      // Task 7: send Basic Auth header with token from localStorage.
      const authorizationToken = localStorage.getItem("authorization_token");
      const headers: Record<string, string> = {};
      if (authorizationToken) {
        headers.Authorization = `Basic ${authorizationToken}`;
      }

      const presignRes = await fetch(
        `${url}?name=${encodeURIComponent(file.name)}`,
        { method: "GET", headers }
      );
      if (!presignRes.ok) {
        if (presignRes.status === 401) {
          alert(
            "401 Unauthorized: Authorization header is missing. Please set 'authorization_token' in localStorage."
          );
        } else if (presignRes.status === 403) {
          alert("403 Forbidden: Invalid credentials. Access denied.");
        }
        throw new Error(
          `Failed to get presigned URL: ${presignRes.status} ${presignRes.statusText}`
        );
      }
      const presignedUrl: string = await presignRes.json();
      console.log("Uploading to S3 via presigned URL");

      const putRes = await fetch(presignedUrl, {
        method: "PUT",
        headers: { "Content-Type": "text/csv" },
        body: file,
      });
      if (!putRes.ok) {
        throw new Error(
          `Upload failed: ${putRes.status} ${putRes.statusText}`
        );
      }
      console.log("Upload succeeded:", putRes.status);
      setFile(undefined);
    } catch (err) {
      console.error("CSV upload error", err);
      alert(
        err instanceof Error ? err.message : "Unknown error during upload"
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {!file ? (
        <input type="file" accept=".csv" onChange={onFileChange} />
      ) : (
        <div>
          <button onClick={removeFile} disabled={isUploading}>
            Remove file
          </button>
          <button onClick={uploadFile} disabled={isUploading}>
            {isUploading ? "Uploading..." : "Upload file"}
          </button>
        </div>
      )}
    </Box>
  );
}
