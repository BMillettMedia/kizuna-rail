import { yenToUSD } from '../includes/helpers.js';
import { getDatabase } from './db-in-file.js';

export function getTicketOptionsByScheduleId(scheduleId) {
  const db = getDatabase();

  const options = db.ticketOptions.filter(
    option => option.scheduleId === scheduleId
  );

  // Convert prices from Yen to USD before returning
  return options.map(option => ({
    ...option,
    priceUSD: yenToUSD(option.price)
  }));
}