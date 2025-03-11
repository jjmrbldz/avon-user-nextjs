import useSWR from 'swr'

export default function getProducts(name?: string, id?: string) {
  const fetcher = async () => {
    try {
      const res = await fetch('/api/products', {method: 'GET'});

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

 return useSWR('/api/products', fetcher);
}