import { View } from "react-native";
import type { Course } from "../courses";
import { Text } from "../ui/text";

/** The language learnt, on top of the one it is explained in. */
export const Flags = ({ course }: { course: Course }) => (
  <View style={{ width: 46, height: 40 }}>
    <Flag emoji={course.known.flag} size={20} left={0} top={0} />
    <Flag emoji={course.target.flag} size={26} left={12} top={6} />
  </View>
);

type FlagProps = { emoji: string; size: number; left: number; top: number };

/** At one size, whatever the text size, so that the two keep their places. */
const Flag = ({ emoji, size, left, top }: FlagProps) => (
  <Text
    style={{ position: "absolute", left, top, fontSize: size, lineHeight: size * 1.3 }}
  >
    {emoji}
  </Text>
);
