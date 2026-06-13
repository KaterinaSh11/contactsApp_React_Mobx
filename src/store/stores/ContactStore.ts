import { makeAutoObservable, runInAction } from 'mobx';
import { ContactDto } from 'src/types/dto/ContactDto';

export class ContactStore {
  contacts: ContactDto[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async loadContacts() {
    try {
      this.loading = true;

      const response = await fetch(
        'https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json'
      );

      const data = await response.json();

      runInAction(() => {
        this.contacts = data;
        this.loading = false;
      });
    } catch {
      runInAction(() => {
        this.error = 'Ошибка загрузки контактов';
        this.loading = false;
      });
    }
  }
}
