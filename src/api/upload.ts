export async function uploadStatement(file: File, accountId?: number): Promise<{
  status: string;
  account_id: number;
  account_name: string;
  transactions_saved: number;
}> {
  const formData = new FormData();
  formData.append("file", file);

  const url = accountId ? `/upload/?account_id=${accountId}` : `/upload/`;
  const res = await fetch(url, { method: "POST", body: formData });
  if (!res.ok) throw new Error("Upload failed");
  return res.json();
}