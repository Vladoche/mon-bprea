// The seed algorithm is part of the reproducibility contracts of UC4-A and UC3-A.
export function randomFor(key) {
  let state = 2166136261;
  for (const character of key) state = Math.imul(state ^ character.codePointAt(0), 16777619);
  const int = (min, max) => {
    state = (state + 0x6d2b79f5) | 0;
    let bits = Math.imul(state ^ state >>> 15, state | 1);
    bits ^= bits + Math.imul(bits ^ bits >>> 7, bits | 61);
    return min + ((bits ^ bits >>> 14) >>> 0) % (max - min + 1);
  };
  const pick = values => values[int(0, values.length - 1)];
  const shuffle = values => {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index--) {
      const other = int(0, index);
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  };
  return { int, pick, shuffle };
}
