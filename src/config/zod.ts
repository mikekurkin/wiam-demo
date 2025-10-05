import * as z from 'zod';

// const customErrorMap: z.ZodErrorMap = (issue, ctx) => {
//   if (issue.code === 'invalid_type' && issue.expected === 'string') {
//     return { message: 'Поле обязательно для заполнения' };
//   }
//   if (issue.code === 'too_small' && issue.minimum === 1 && issue.type === 'string') {
//     return { message: 'Поле обязательно для заполнения' };
//   }
//   return { message: ctx.defaultError };
// };
// z.setErrorMap(customErrorMap);

z.config(z.locales.ru());
z.config({
  customError: iss => {
    if (iss.code === 'invalid_type' && iss.expected === 'string') {
      return 'Поле обязательно для заполнения';
    }
    if (iss.code === 'too_small' && 'minimum' in iss && iss.minimum === 1) {
      return 'Поле обязательно для заполнения';
    }
    return undefined;
  },
});
