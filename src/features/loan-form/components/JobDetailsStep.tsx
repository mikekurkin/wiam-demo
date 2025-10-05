import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { useOutletContext } from 'react-router';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';
import type { OutletContextType } from '../LoanForm';
import type { LoanFormData } from '../schemas/FormDataSchema';

export const JobDetailsStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<LoanFormData>();

  const { externalJobsList, jobListIsLoading } = useOutletContext<OutletContextType>();

  return (
    <Form noValidate>
      <SelectInput label='Место работы' id='jobPlace' {...register('job.jobPlace')} error={errors.job?.jobPlace}>
        {!jobListIsLoading &&
          externalJobsList.map(job => (
            <option key={job} value={job}>
              {job}
            </option>
          ))}
      </SelectInput>
      <TextInput label='Адрес проживания' id='address' {...register('job.address')} error={errors.job?.address} />
    </Form>
  );
};
