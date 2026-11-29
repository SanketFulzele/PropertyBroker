import {
  ShieldCheck, FileCheck2, BadgeCheck, KeyRound, MapPin, TrendingUp, Route as RoadIcon,
  Droplets, Fence, Landmark, GraduationCap, Hospital, Plane, Navigation, Building2, CalendarCheck, Store,
} from "lucide-react";

const MAP = {
  shield: ShieldCheck, file: FileCheck2, check: BadgeCheck, key: KeyRound, map: MapPin,
  trend: TrendingUp, road: RoadIcon, drop: Droplets, gate: Fence, bank: Landmark,
  school: GraduationCap, hospital: Hospital, plane: Plane, navigation: Navigation, building: Building2, calendar: CalendarCheck, landmark: Landmark, build: Building2, store: Store,
} as const;

export default function LandingIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Cmp = MAP[name as keyof typeof MAP] ?? BadgeCheck;
  return <Cmp size={size} strokeWidth={2} aria-hidden="true" />;
}
