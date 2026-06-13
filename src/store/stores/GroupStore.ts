import { makeAutoObservable, runInAction } from 'mobx';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';

export class GroupStore {
  groups: GroupContactsDto[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async loadGroups() {
    try {
      this.loading = true;

      const response = await fetch(
        'https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json'
      );

      const data = await response.json();

      runInAction(() => {
        this.groups = data;
        this.loading = false;
      });
    } catch {
      runInAction(() => {
        this.error = 'Ошибка загрузки групп';
        this.loading = false;
      });
    }
  }
}
