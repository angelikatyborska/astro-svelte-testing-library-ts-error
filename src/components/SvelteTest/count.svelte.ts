export function createCounter() {
  let count = $state<number>(100);

  return {
    get count() {
      return count;
    },
    decrement: () => (count -= 1),
    increment: () => (count += 1),
  };
}
