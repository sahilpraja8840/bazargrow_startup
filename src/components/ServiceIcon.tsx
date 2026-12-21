import {
  Camera,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  PhoneCall,
  Search,
  UserCheck,
} from 'lucide-react';
import { ServiceIconName } from '../types';

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'map-pin':
      return <MapPin className={className} strokeWidth={1.75} />;
    case 'camera':
      return <Camera className={className} strokeWidth={1.75} />;
    case 'globe':
      return <Globe className={className} strokeWidth={1.75} />;
    case 'search':
      return <Search className={className} strokeWidth={1.75} />;
    case 'message-square':
      return <MessageSquare className={className} strokeWidth={1.75} />;
    case 'phone-call':
      return <PhoneCall className={className} strokeWidth={1.75} />;
    case 'palette':
      return <Palette className={className} strokeWidth={1.75} />;
    case 'mail':
      return <Mail className={className} strokeWidth={1.75} />;
    case 'user-check':
      return <UserCheck className={className} strokeWidth={1.75} />;
  }
}
