import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/id";

dayjs.extend(relativeTime);
dayjs.locale("id");

export const diffForHuman = (date: Date): string => {
  return dayjs(date).fromNow();
};

export const formatDayAndmonth = (date:Date) => {
  const formatted = new Date(date).toLocaleDateString('id-ID',{
    day:'numeric',
    month:'long',
  })
  
  return formatted
}
export const formatDayAndmonthShort = (date:Date) => {
  const formatted = new Date(date).toLocaleDateString('id-ID',{
    day:'numeric',
    month:'short',
  })
  
  return formatted
}
export const formatDayAndmonthalsoYearShort = (date:Date) => {
  const formatted = new Date(date).toLocaleDateString('id-ID',{
    day:'numeric',
    month:'short',
    year:'numeric'
  })
  
  return formatted
}
export const formatHour = (date:Date) => {
  const formatted = new Date(date).toLocaleDateString('id-ID',{
    hour:"numeric",
    minute:"numeric",
    second:"numeric"
  })
  
  return formatted
}