import moment from 'moment';

export const formatDate = (date: Date | string, format?: string): string =>
  moment
    .utc(date)
    .local()
    .format(format || 'LL');
