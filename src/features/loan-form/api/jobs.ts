import { apiFetch } from '../../../shared/api/client';
import { JobsResponseSchema } from '../schemas/JobsResponseSchema';

const BASE_URL = 'https://dummyjson.com/products';

export async function fetchJobsList() {
  const data = await apiFetch(`${BASE_URL}/category-list`);
  return JobsResponseSchema.parse(data);
}
