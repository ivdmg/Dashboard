export const formatUserTableDateCell = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

export const buildVisiblePaginationLabels = (
  currentPageNumber: number,
  totalPageCount: number,
): (number | string)[] => {
  if (totalPageCount <= 7) {
    return Array.from(
      { length: totalPageCount },
      (ignoredArraySlot, zeroBasedIndex) => zeroBasedIndex + 1,
    );
  }
  const labels: (number | string)[] = [1];
  if (currentPageNumber > 3) labels.push("...");
  for (
    let pageNumber = Math.max(2, currentPageNumber - 1);
    pageNumber <= Math.min(totalPageCount - 1, currentPageNumber + 1);
    pageNumber += 1
  ) {
    labels.push(pageNumber);
  }
  if (currentPageNumber < totalPageCount - 2) labels.push("...");
  labels.push(totalPageCount);
  return labels;
};
