import type { components } from './schema';

type Schemas = components['schemas'];

export type TProject = Schemas['ProjectRead'];
export type TProjectCreate = Schemas['ProjectCreate'];
export type TProjectUpdate = Schemas['ProjectUpdate'];
export type TProjectPage = Schemas['Page_ProjectRead_'];
export type TErrorResponse = Schemas['ErrorResponse'];
