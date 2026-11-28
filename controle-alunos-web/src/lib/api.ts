/**
 * Centraliza e autentica as requisições HTTP feitas do servidor Next.js para a
 * API REST em AdonisJS, gerenciando o login da conta de serviço e o Bearer token.
 */
let cachedToken: string | null = null;

async function getAdonisToken(): Promise<string> {
  if (cachedToken) return cachedToken;

  const response = await fetch(`${process.env.API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email: process.env.API_SERVICE_EMAIL,
      password: process.env.API_SERVICE_PASSWORD,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Falha ao autenticar conta de serviço na API AdonisJS.");
  }

  const data = await response.json();
  cachedToken = data.token.token;
  return cachedToken!;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getAdonisToken();

  const makeRequest = (bearerToken: string) =>
    fetch(`${process.env.API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${bearerToken}`,
        ...options.headers,
      },
      cache: "no-store",
    });

  let response = await makeRequest(token);

  if (response.status === 401) {
    cachedToken = null;
    const freshToken = await getAdonisToken();
    response = await makeRequest(freshToken);
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Erro na API: ${response.status}`);
  }

  if (response.status === 204) return null as T;
  return response.json();
}
