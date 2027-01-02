import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../Select';

const meta = {
  title: 'Components/UI/Select',
  component: Select,
  tags: ['autodocs'],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-60">
        <SelectValue placeholder="Wybierz kierunek" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="informatyka">Informatyka</SelectItem>
        <SelectItem value="sztuczna-inteligencja">Sztuczna inteligencja</SelectItem>
        <SelectItem value="automatyka">Automatyka i robotyka</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="i-stopien">
      <SelectTrigger className="w-60">
        <SelectValue placeholder="Wybierz stopień" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="i-stopien">I stopień</SelectItem>
        <SelectItem value="ii-stopien">II stopień</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-60">
        <SelectValue placeholder="Typ zajęć" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Formy zajęć</SelectLabel>
          <SelectItem value="wyklad">Wykład</SelectItem>
          <SelectItem value="cwiczenia">Ćwiczenia</SelectItem>
          <SelectItem value="laboratorium">Laboratorium</SelectItem>
          <SelectItem value="projekt">Projekt</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-60">
        <SelectValue placeholder="Niedostępny" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Opcja A</SelectItem>
      </SelectContent>
    </Select>
  ),
};
