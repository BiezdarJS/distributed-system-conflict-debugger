import { ClientTypeEnum } from '@shared/enums/client-type.enum';

export type UserIntentEvent = {
  id: string;
  dataModelType: 'TEXT' | 'COUNTER' | 'ENUM' | 'LIST';
  payload: {
    value: string;
  };
  source: ClientTypeEnum;
  baseVersion: number;
  logicalTimestamp: number;
};
