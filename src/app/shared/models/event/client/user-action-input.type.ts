import { ClientTypeEnum } from '@shared/enums/client-type.enum';

export type UserActionInput = {
  dataModelType: 'TEXT' | 'COUNTER' | 'ENUM' | 'LIST';
  value: string;
  source: ClientTypeEnum.ClientA | ClientTypeEnum.ClientB;
};
