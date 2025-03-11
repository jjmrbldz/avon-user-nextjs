import useSWR from 'swr'

export default function getProducts(id?: string) {
  const url = id ? `/api/products?id=${id}` : '/api/products'
  const fetcher = async () => {
    try {
      const res = await fetch(url, {method: 'GET'});

      if (res.status === 200) {
        return await res.json();
      } else {
        return [];
      }
    } catch (error) {
      console.error(error);
      return [];
    }
  }

 return useSWR(url, fetcher);
}