export const buildSequentialIndices = (itemCount: number): number[] =>
  Array.from({ length: itemCount }, (_, zeroBasedIndex) => zeroBasedIndex);
