'use client'
import React, { useEffect, useRef } from 'react'
import { motion, useAnimation, useInView } from "framer-motion"
import { useSafeMotion } from '@/hooks/useSafeMotion'

type AnimateProps = {
  children: JSX.Element
  className?: string
}

export const AnimateWelcome: React.FC<AnimateProps> = ({ children }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })
  const motionEnabled = useSafeMotion();

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    } 
  }, [isInView, mainControls]);
  return (
    <div ref={ref}>
      <motion.div
        variants={{
          hidden: { opacity: 0, x: 0, display: "none" },
          visible: { opacity: 1, x: 10, display: "block" }
        }}
        initial={motionEnabled ? "hidden" : "visible"}
        animate={motionEnabled ? mainControls : "visible"}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export const AnimateWelcomeLeft: React.FC<AnimateProps> = ({ children }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    } 
  }, [isInView, mainControls]);
  return (
    <div ref={ref}>
      <motion.div
        variants={{
          hidden: { opacity: 0, x: 75, display: "none" },
          visible: { opacity: 1, x: 0, display: "block" }
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 1, delay: 0.5 }}
        className='h-[30.5vw]'
      >
        {children}
      </motion.div>
    </div>
  )
}
export const AnimateWelcomeBack: React.FC<AnimateProps> = ({ children, className }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })
  const motionEnabled = useSafeMotion();

  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);
  
  return (
    <div ref={ref} className={className} style={{ width: '100%' }}>
      <motion.div
        className={className ? "h-full" : undefined}
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 }
        }}
        initial={motionEnabled ? "hidden" : "visible"}
        animate={!motionEnabled || mainControls}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {children}
      </motion.div>
    </div>
  )
}
