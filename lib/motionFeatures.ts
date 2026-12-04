/**
 * framer-motion's animation engine, loaded on demand by <LazyMotion> in
 * app/providers.tsx. Components use the light `m.*` elements, so no page pays
 * for the engine until something actually animates.
 */
import { domAnimation } from 'framer-motion';

export default domAnimation;
