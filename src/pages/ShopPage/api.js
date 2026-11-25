export default async function fetchAPI(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(response.status);
  }

  return await response.json();
}
