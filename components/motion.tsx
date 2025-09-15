"use client"

import React from "react"

type MotionProps = any

const MOTION_PROP_KEYS = new Set([
  // animation lifecycle
  "initial",
  "animate",
  "exit",
  "variants",
  "transition",
  "onUpdate",
  "onAnimationComplete",
  // layout
  "layout",
  "layoutId",
  // interactions / gestures
  "whileHover",
  "whileTap",
  "whileInView",
  "viewport",
  // drag
  "drag",
  "dragConstraints",
  "dragElastic",
  "dragMomentum",
  "dragSnapToOrigin",
  "onDrag",
  "onDragStart",
  "onDragEnd",
  "onDragTransitionEnd",
  // viewport callbacks
  "onViewportEnter",
  "onViewportLeave",
])

function stripMotionProps<T extends Record<string, any>>(props: T) {
  const clean: Record<string, any> = {}
  for (const key in props) {
    if (!MOTION_PROP_KEYS.has(key)) clean[key] = (props as any)[key]
  }
  return clean as T
}

function createMotion<T extends keyof React.JSX.IntrinsicElements>(tag: T) {
  const Comp = React.forwardRef<any, MotionProps>(({ children, ...rest }, ref) => {
    const Tag: any = tag
    const domProps = stripMotionProps(rest)
    return <Tag ref={ref} {...domProps}>{children}</Tag>
  })
  Comp.displayName = `motion.${String(tag)}`
  return Comp
}

export const motion = {
  div: createMotion('div'),
  nav: createMotion('nav'),
  section: createMotion('section'),
}

export const AnimatePresence: React.FC<{ children?: React.ReactNode; mode?: any }> = ({ children }) => <>{children}</>
