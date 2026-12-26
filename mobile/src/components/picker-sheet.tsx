import type { ReactNode } from "react";
import { Group, ListRow } from "../ui/list";
import { Sheet } from "../ui/sheet";
import { Text } from "../ui/text";

type Props<T> = {
  title: string;
  about?: string;
  options: { value: T; title: string; start?: ReactNode }[];
  selected: T;
  onPick: (value: T) => void;
  onClose: () => void;
};

/** A list to pick one from. */
export function PickerSheet<T extends string | number>(props: Props<T>) {
  const { title, about, options, selected, onPick, onClose } = props;
  return (
    <Sheet onClose={onClose}>
      <Text variant="heading">{title}</Text>
      {about && <Text>{about}</Text>}
      <Group>
        {options.map(({ value, ...option }) => (
          <ListRow
            key={value}
            {...option}
            selected={value === selected}
            onPress={() => {
              onClose();
              if (value !== selected) onPick(value);
            }}
          />
        ))}
      </Group>
    </Sheet>
  );
}
