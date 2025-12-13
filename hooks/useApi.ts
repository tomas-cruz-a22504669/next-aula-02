import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export function useApi(url: string) {
  const { data, error, isLoading } = useSWR(url, fetcher);

  return {
    data,
    isLoading,
    error,
  };
}
