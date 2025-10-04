import { useEffect, useState } from 'react';
import { Form } from 'react-bootstrap';

import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';

export const JobDetailsStep = () => {
  const [externalJobsList, setExternalJobsList] = useState<string[]>([]);
  const [jobListIsLoading, setJobListIsLoading] = useState(false);


  useEffect(() => {
    setJobListIsLoading(true);
    fetch('https://dummyjson.com/products/category-list')
      .then(res => res.json()) //todo: validate with zod
      .then(setExternalJobsList)
      .then(() => setJobListIsLoading(false));
  }, []);

  return (
    <Form>
      <SelectInput label='Место работы' id='jobPlace'>
        {!jobListIsLoading && externalJobsList.map(job => <option value={job}>{job}</option>)}
      </SelectInput>
      <TextInput label='Адрес проживания' id='address' />
    </Form>
  );
};
