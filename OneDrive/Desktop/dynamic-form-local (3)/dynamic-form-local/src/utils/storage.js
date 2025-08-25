const KEY = 'forms_v2';

const read = () => JSON.parse(localStorage.getItem(KEY) || '[]');
const write = (arr) => localStorage.setItem(KEY, JSON.stringify(arr));

export const createForm = (schema) => {
  const forms = read();
  const id = Date.now().toString();
  forms.push({ id, schema, submissions: [], createdAt: new Date().toISOString() });
  write(forms);
  return id;
};

export const updateForm = (id, schema) => {
  const forms = read();
  const i = forms.findIndex(f => f.id === id);
  if (i !== -1) {
    forms[i].schema = schema;
    write(forms);
  }
};

export const listForms = () => read();

export const getForm = (id) => read().find(f => f.id === id);

export const deleteForm = (id) => {
  const forms = read().filter(f => f.id !== id);
  write(forms);
};

export const addSubmission = (id, submission) => {
  const forms = read();
  const i = forms.findIndex(f => f.id === id);
  if (i !== -1) {
    forms[i].submissions.push({ id: Date.now().toString(), submittedAt: new Date().toISOString(), data: submission });
    write(forms);
  }
};
