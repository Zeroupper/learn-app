import { Tabs } from "expo-router/js-tabs";
import { useState } from "react";
import { Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CourseSheet } from "../../components/course-sheet";
import { Flags } from "../../components/flags";
import { skillIcons } from "../../components/skills";
import { toast } from "../../device/dialogs";
import { tr } from "../../languages/tr";
import { useApp } from "../../state/app";
import { Row } from "../../ui/card";
import { Icon, type IconName } from "../../ui/icon";
import { fonts, Text } from "../../ui/text";
import { useTheme } from "../../ui/theme";

const tab = (title: string, icon: IconName) => ({
  title,
  tabBarIcon: ({ color }: { color: unknown }) => (
    <Icon name={icon} size={28} color={color as string} />
  ),
});

export default function TabsLayout() {
  const theme = useTheme();
  return (
    <Tabs
      screenOptions={{
        header: () => <Header />,
        tabBarStyle: { backgroundColor: theme.card, borderTopWidth: 0 },
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.onSurfaceVariant,
        tabBarLabelStyle: { fontSize: 13, fontFamily: fonts[800] },
        tabBarAllowFontScaling: false,
      }}
    >
      <Tabs.Screen name="index" options={tab(tr("Home"), "home")} />
      <Tabs.Screen name="practice" options={tab(tr("Practice"), "forum")} />
      <Tabs.Screen name="grammar" options={tab(tr("Grammar"), skillIcons.grammar)} />
      <Tabs.Screen name="exam" options={tab(tr("Exam"), skillIcons.exam)} />
      <Tabs.Screen name="profile" options={tab(tr("Profile"), "person")} />
    </Tabs>
  );
}

/** Bright enough to read on a dark screen. */
const bright = { orange: "#ff9f1c", coral: "#ff5d73" };

function Header() {
  const { surface, dark, hues, onSurfaceVariant } = useTheme();
  const { streak, hearts, wordsToNextHeart } = useApp((s) => s.stats);
  const course = useApp((s) => s.course);
  const [picking, setPicking] = useState(false);
  const insets = useSafeAreaInsets();
  const colors = dark ? bright : hues;
  return (
    <Row
      gap={0}
      style={{
        justifyContent: "space-between",
        paddingTop: insets.top + 6,
        paddingBottom: 6,
        paddingHorizontal: 20,
        backgroundColor: surface,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${tr("Language")}: ${course.title}`}
        hitSlop={10}
        onPress={() => setPicking(true)}
      >
        <Flags course={course} />
      </Pressable>
      <Row gap={20}>
        <Counter
          icon="local-fire-department"
          color={streak > 0 ? colors.orange : onSurfaceVariant}
          value={streak}
          label={tr("Streak (days)")}
        />
        <Counter
          icon="favorite"
          color={hearts > 0 ? colors.coral : onSurfaceVariant}
          value={hearts}
          label={
            wordsToNextHeart === 0
              ? tr("Hearts — each missed day costs one")
              : tr("Hearts — words to the next one: {0}", wordsToNextHeart)
          }
        />
      </Row>
      {picking && <CourseSheet onClose={() => setPicking(false)} />}
    </Row>
  );
}

type CounterProps = { icon: IconName; color: string; value: number; label: string };

/** Says what it counts when tapped. */
const Counter = ({ icon, color, value, label }: CounterProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${label}: ${value}`}
    hitSlop={10}
    onPress={() => toast(label)}
  >
    <Row gap={5}>
      <Icon name={icon} size={26} color={color} />
      {/* At one size, so that the row always fits. */}
      <Text weight={900} color={color} style={{ fontSize: 24, lineHeight: 32 }}>
        {value}
      </Text>
    </Row>
  </Pressable>
);
