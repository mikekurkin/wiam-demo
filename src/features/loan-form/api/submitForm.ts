import { apiFetch } from "../../../shared/api/client";
import type { LoanFormData } from "../schemas/FormDataSchema";
import { LoanResponseSchema } from "../schemas/LoanResponseSchema";


const BASE_URL = 'https://dummyjson.com/products';

export async function submitLoanForm(data: LoanFormData) {
  const response = await apiFetch(`${BASE_URL}/add`, {
    method: 'POST',
    body: JSON.stringify({
      title: `${data.personal?.firstName} ${data.personal?.lastName}`,
    }),
  });

  return LoanResponseSchema.parse(response);
}
