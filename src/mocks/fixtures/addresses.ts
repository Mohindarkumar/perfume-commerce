import type { Address } from '@/types/account'

export const addresses: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Jordan Ellis',
    line1: '128 Ashcombe Road',
    city: 'London',
    state: '',
    postalCode: 'SW11 2QJ',
    country: 'United Kingdom',
    phone: '+44 7700 900123',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    fullName: 'Jordan Ellis',
    line1: '44 Bishopsgate',
    line2: 'Floor 12',
    city: 'London',
    state: '',
    postalCode: 'EC2N 4AH',
    country: 'United Kingdom',
    phone: '+44 7700 900123',
    isDefault: false,
  },
]
