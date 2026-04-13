import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const Stair = (props) => {
  const currentPath = useLocation().pathname
  const stairRef = useRef(null)
  const PageRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.set(stairRef.current, { autoAlpha: 1 })

    tl.from('.stair', {
      height: 0,
      stagger: { amount: -0.25 }
    })

    tl.to('.stair', {
      y: '100%',
      stagger: { amount: -0.25 }
    })

    tl.set(stairRef.current, { autoAlpha: 0 })
    tl.set('.stair', { y: 0 })

    // ✅ Sirf opacity — koi layout shift nahi, loco safe
    tl.from(PageRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    })

  }, [currentPath])

  return (
    <div className="min-h-screen">
      <div ref={stairRef} className='h-screen w-full fixed top-0 z-[999] pointer-events-none'>
        <div className='h-full w-full flex'>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
        </div>
      </div>

      <div ref={PageRef}>
        {props.children}
      </div>
    </div>
  )
}

export default Stair