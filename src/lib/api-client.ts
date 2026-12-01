import axios, { isAxiosError } from 'axios'

const api = axios.create({
  timeout: 5_000,
})

api.interceptors.response.use(
  (res) => {
    console.info(
      `[http] ${res.config.method?.toUpperCase()} ${res.config.url} ${res.status}`,
    )
    return res
  },
  (error: unknown) => {
    if (isAxiosError(error)) {
      console.error(
        `[http] ${error.config?.url} ${error.response?.status ?? error.code}`,
      )
    }
    return Promise.reject(error)
  },
)

export default api
