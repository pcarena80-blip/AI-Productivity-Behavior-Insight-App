import { Text } from "react-native";
import SectionHeader from "../../../components/SectionHeader";
import SurfaceCard from "../../../components/SurfaceCard";
import { colors, typography } from "../../../theme";

export default function HomeInsightCard({ insight }) {
  return (
    <SurfaceCard>
      <SectionHeader title={insight.title} description="A calm summary based only on the entries saved today." style={{ marginBottom: 12 }} />
      <Text style={{ ...typography.body, color: colors.ink }}>{insight.body}</Text>
    </SurfaceCard>
  );
}
