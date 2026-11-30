import OccasionView from "@/components/OccasionView";
import { OCCASIONS_DATA } from "@/data/occasions";

export default function PresentacionEscolarPage() {
  return <OccasionView occasion={OCCASIONS_DATA["presentacion-escolar"]} />;
}
