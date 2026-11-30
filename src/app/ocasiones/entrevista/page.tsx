import OccasionView from "@/components/OccasionView";
import { OCCASIONS_DATA } from "@/data/occasions";

export default function EntrevistaPage() {
  return <OccasionView occasion={OCCASIONS_DATA["entrevista"]} />;
}
