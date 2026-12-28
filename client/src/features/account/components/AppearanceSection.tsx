import { isTheme, themeOptions } from '@/contexts/ThemeContext';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { useTheme } from '@/hooks/useTheme';
import AccountSection from './AccountSection';
import ThemeCard from './ThemeCard';

export default function AppearanceSection() {
  const { theme, setTheme } = useTheme();

  return (
    <AccountSection id="appearance" title="Wygląd">
      <p className="mt-2 text-sm text-surface-muted-foreground">
        Wybierz wariant z dostępnych motywów.
      </p>
      <RadioGroup
        aria-label="Motyw"
        className="mt-5 grid-cols-1 gap-4 sm:grid-cols-2"
        onValueChange={(value) => isTheme(value) && setTheme(value)}
        value={theme}
      >
        {themeOptions.map(({ value, label }) => (
          <ThemeCard isSelected={theme === value} key={value} label={label} value={value} />
        ))}
      </RadioGroup>
    </AccountSection>
  );
}
