/** UI-shaped domain types. The backend's JSON is only known to normalize.ts. */
export type InternetService = 'fibernet' | 'adsl';

export type ServiceAvailability = {
  id: InternetService;
  available: boolean;
  /** FiberNet tier slugs offered on this line, e.g. ['lite', 'vip']. */
  tiers: string[];
};

export type Availability = {
  services: ServiceAvailability[];
  /** Closest alternative when the requested service is unavailable. */
  alternative?: { id: InternetService; note?: string };
};
