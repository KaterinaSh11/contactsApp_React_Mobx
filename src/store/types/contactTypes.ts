import { ContactDto } from 'src/types/dto/ContactDto';

export const LOAD_CONTACTS_REQUEST = 'LOAD_CONTACTS_REQUEST';
export const LOAD_CONTACTS_SUCCESS = 'LOAD_CONTACTS_SUCCESS';
export const LOAD_CONTACTS_ERROR = 'LOAD_CONTACTS_ERROR';

interface LoadContactsRequestAction {
  type: typeof LOAD_CONTACTS_REQUEST;
}

interface LoadContactsSuccessAction {
  type: typeof LOAD_CONTACTS_SUCCESS;
  payload: ContactDto[];
}

interface LoadContactsErrorAction {
  type: typeof LOAD_CONTACTS_ERROR;
  payload: string;
}

export type ContactAction =
  | LoadContactsRequestAction
  | LoadContactsSuccessAction
  | LoadContactsErrorAction;
  