export default function getOpinionsLabel(count: number) {
  switch (count) {
    case 1:
      return '1 opinia';
    default: {
      const lastTwoDigits = count % 100;
      const lastDigit = count % 10;

      if (lastTwoDigits >= 12 && lastTwoDigits <= 14) {
        return `${count} opinii`;
      }

      if (lastDigit >= 2 && lastDigit <= 4) {
        return `${count} opinie`;
      }

      return `${count} opinii`;
    }
  }
}
