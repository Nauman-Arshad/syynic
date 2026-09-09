import { domMax } from "framer-motion";

/**
 * Framer Motion feature bundle, loaded asynchronously by MotionProvider so the
 * animation runtime stays out of the JavaScript that must run before the page
 * becomes interactive. `domMax` includes layout animations (Pricing and the
 * Projects filter use `layoutId`).
 */
export default domMax;
