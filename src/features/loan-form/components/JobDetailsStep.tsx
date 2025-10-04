import { Form } from 'react-bootstrap';

import { useFormContext } from 'react-hook-form';
import { useOutletContext } from 'react-router';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';
import type { OutletContextType } from '../LoanForm';

interface JobDetailsForm {
  job: {
    jobPlace: string;
    address: string;
  };
}

export const JobDetailsStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<JobDetailsForm>();

  const { externalJobsList, jobListIsLoading } = useOutletContext<OutletContextType>();

  return (
    <Form noValidate>
      <SelectInput
        label='Место работы'
        id='jobPlace'
        {...register('job.jobPlace', { required: 'Поле обязательно для заполнения' })}
        error={errors.job?.jobPlace}
      >
        {!jobListIsLoading &&
          externalJobsList.map(job => (
            <option key={job} value={job}>
              {job}
            </option>
          ))}
      </SelectInput>
      <TextInput
        label='Адрес проживания'
        id='address'
        {...register('job.address', { required: 'Поле обязательно для заполнения' })}
        error={errors.job?.address}
      />
    </Form>
  );
};
