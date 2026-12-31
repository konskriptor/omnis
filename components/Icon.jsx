import { Flame, Compass, Tent, RadioTower, HeartPulse, Drill, House, Zap, Droplet, Cpu, HousePlug, Car, Bike, Sprout, Hexagon, CookingPot, Scissors, Wallet, KeyRound, FlaskConical, Landmark, Globe, Wrench } from 'lucide-react';
const M = { flame: Flame, compass: Compass, tent: Tent, radio: RadioTower, heart: HeartPulse, drill: Drill, house: House, zap: Zap, droplet: Droplet, cpu: Cpu, 'house-plug': HousePlug, car: Car, bike: Bike, sprout: Sprout, bee: Hexagon, pot: CookingPot, soap: Scissors, wallet: Wallet, key: KeyRound, flask: FlaskConical, landmark: Landmark, globe: Globe, wrench: Wrench };
export default function Icon({ name, size = 24 }) {
  const I = M[name] || Globe;
  return <I size={size} strokeWidth={1.6} aria-hidden="true" />;
}
