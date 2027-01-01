const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  console.log("Environment variable is not defined");
  throw new Error("Api Url Enivornment variable is missing.");
}

export { apiUrl };
