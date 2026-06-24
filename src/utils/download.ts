export async function downloadFile(fileName: string, folder = "合作报告") {
  const response = await fetch(
    `/${folder}/${encodeURIComponent(fileName)}`,
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch ${fileName}`);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
