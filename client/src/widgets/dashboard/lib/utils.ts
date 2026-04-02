const russianMonthAbbreviations = [
  "Янв",
  "Фев",
  "Мар",
  "Апр",
  "Май",
  "Июн",
  "Июл",
  "Авг",
  "Сен",
  "Окт",
  "Ноя",
  "Дек",
];

export const formatRegistrationMonthAxisLabel = (
  yearMonthKey: string,
): string => {
  const [yearPart, monthPart] = yearMonthKey.split("-");
  const monthIndex = Number(monthPart) - 1;
  const monthLabel = russianMonthAbbreviations[monthIndex] ?? monthPart;
  return `${monthLabel} ${yearPart.slice(2)}`;
};

export const formatShareOfTotalLabel = (
  partCount: number,
  totalCount: number,
): string => `${((partCount / totalCount) * 100).toFixed(1)}%`;
