'use client'

import { memo, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

// Optimized Image component with better performance
export const OptimizedImage = memo(function OptimizedImage({ 
  src, 
  alt, 
  width, 
  height, 
  className = '', 
  priority = false,
  quality = 75,
  loading = 'lazy',
  ...props 
}) {
  const sizes = useMemo(() => {
    if (width && height) {
      return `${width}px`
    }
    return '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
  }, [width, height])

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      quality={quality}
      loading={loading}
      sizes={sizes}
      {...props}
    />
  )
})

// Optimized motion wrapper for better performance
export const OptimizedMotion = memo(function OptimizedMotion({ 
  children, 
  delay = 0, 
  duration = 0.5,
  className = '',
  viewport = { once: true, margin: '-50px' },
  ...props 
}) {
  const variants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        delay, 
        duration, 
        ease: 'easeOut' 
      }
    }
  }), [delay, duration])

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
})

// Reduced animation component for heavy lists
export const MinimalMotion = memo(function MinimalMotion({ 
  children, 
  index = 0, 
  className = '' 
}) {
  const style = useMemo(() => ({
    animationDelay: `${index * 0.1}s`
  }), [index])

  return (
    <div 
      className={`animate-fade-in-up ${className}`}
      style={style}
    >
      {children}
    </div>
  )
})

// Virtual scrolling helper for large lists
export const VirtualizedList = memo(function VirtualizedList({ 
  items, 
  renderItem, 
  itemHeight = 100,
  containerHeight = 400,
  className = '' 
}) {
  const visibleItems = useMemo(() => {
    const visibleCount = Math.ceil(containerHeight / itemHeight) + 2
    return items.slice(0, visibleCount)
  }, [items, itemHeight, containerHeight])

  return (
    <div className={`overflow-y-auto ${className}`} style={{ height: containerHeight }}>
      {visibleItems.map((item, index) => (
        <div key={item.id || index} style={{ height: itemHeight }}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  )
})

// Debounced input for better performance
export const DebouncedInput = memo(function DebouncedInput({ 
  value, 
  onChange, 
  delay = 300, 
  ...props 
}) {
  const debouncedOnChange = useCallback(
    debounce((value) => onChange(value), delay),
    [onChange, delay]
  )

  return (
    <input
      {...props}
      defaultValue={value}
      onChange={(e) => debouncedOnChange(e.target.value)}
    />
  )
})

// Utility function for debouncing
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}