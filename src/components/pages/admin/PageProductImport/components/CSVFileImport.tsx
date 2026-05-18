import React from "react";
import axios from "axios";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type CSVFileImportProps = {
  url: string;
  title: string;
};

export default function CSVFileImport({ url, title }: CSVFileImportProps) {
  const [file, setFile] = React.useState<File>();

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setFile(file);
    }
  };

  const removeFile = () => {
    setFile(undefined);
  };

  const uploadFile = async () => {
    if (!file) return;
    console.log("uploadFile to", url);

    // Task 7: send Basic Auth header with token from localStorage.
    const authorizationToken = localStorage.getItem("authorization_token");
    const headers: Record<string, string> = {};
    if (authorizationToken) {
      headers.Authorization = `Basic ${authorizationToken}`;
    }

    // 1. Get presigned URL from Import Service (protected by basicAuthorizer).
    const response = await axios.get<string>(url, {
      params: { name: file.name },
      headers,
    });
    console.log("File to upload: ", file.name);
    console.log("Uploading to: ", response.data);

    // 2. PUT the file straight to S3 using the presigned URL.
    const result = await fetch(response.data, {
      method: "PUT",
      body: file,
    });
    console.log("Result: ", result);

    setFile(undefined);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {!file ? (
        <input type="file" onChange={onFileChange} />
      ) : (
        <div>
          <button onClick={removeFile}>Remove file</button>
          <button onClick={uploadFile}>Upload file</button>
        </div>
      )}
    </Box>
  );
}
