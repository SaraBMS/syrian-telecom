'use client';

import { checkAvailability } from '@/app/actions/availability';
import { useResultMutation } from '@/hooks/useResultMutation';
import type { AvailabilityQuery } from './schema';
import type { Availability } from './types';

export function useAvailability() {
  return useResultMutation<AvailabilityQuery, Availability>(['availability', 'check'], checkAvailability);
}
