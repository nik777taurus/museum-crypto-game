/**
 * Возвращает правильную форму слова для русского языка
 * в зависимости от числа.
 *
 * @param count — число (например, 5)
 * @param one   — форма для 1: «пункт»
 * @param few   — форма для 2-4: «пункта»
 * @param many  — форма для 5-20: «пунктов»
 */
export const pluralize = (
  count: number,
  one: string,
  few: string,
  many: string
): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
};