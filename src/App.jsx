import { useState, useEffect, useRef } from 'react'
import './App.css'
import fireCracklingAudio from './assets/fire-crackling-229897.mp3'

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseInside, setIsMouseInside] = useState(false)
  const [isCandleActive, setIsCandleActive] = useState(false)
  const darknessRef = useRef(null)
  const audioRef = useRef(null)

  // Initialize - ensure screen is completely black
  useEffect(() => {
    if (darknessRef.current) {
      darknessRef.current.style.background = '#000000'
    }
  }, [])

  // Calculate responsive reveal radius based on screen size (halved)
  const getRevealRadius = () => {
    const width = window.innerWidth
    if (width <= 360) return 88
    if (width <= 480) return 100
    if (width <= 768) return 125
    return 150
  }

  // Handle static candle click
  const handleCandleClick = (e) => {
    setIsCandleActive(true)
    setIsMouseInside(true)
    document.body.style.cursor = 'none'

    // Start background audio
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
        console.log('Audio autoplay prevented:', err)
      })
    }

    // Set initial position to current mouse position
    const x = e.clientX
    const y = e.clientY
    const radius = getRevealRadius()
    setMousePosition({ x, y })

    // Reveal the letter at click position
    if (darknessRef.current) {
      darknessRef.current.style.background = `radial-gradient(circle ${radius}px at ${x}px ${y}px, transparent 0%, transparent 40%, rgba(0,0,0,0.7) 60%, #000000 100%)`
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isCandleActive) return

      const x = e.clientX
      const y = e.clientY
      const radius = getRevealRadius()
      setMousePosition({ x, y })

      // Update darkness overlay with radial gradient mask
      if (darknessRef.current) {
        darknessRef.current.style.background = `radial-gradient(circle ${radius}px at ${x}px ${y}px, transparent 0%, transparent 40%, rgba(0,0,0,0.7) 60%, #000000 100%)`
      }
    }

    const handleMouseEnter = () => {
      setIsMouseInside(true)
    }

    const handleMouseLeave = () => {
      setIsMouseInside(false)
      // Reset darkness overlay to full black
      if (darknessRef.current && isCandleActive) {
        darknessRef.current.style.background = '#000000'
      }
    }

    const handleResize = () => {
      // Update gradient on resize
      if (darknessRef.current && isCandleActive) {
        const radius = getRevealRadius()
        darknessRef.current.style.background = `radial-gradient(circle ${radius}px at ${mousePosition.x}px ${mousePosition.y}px, transparent 0%, transparent 40%, rgba(0,0,0,0.7) 60%, #000000 100%)`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)
    document.body.addEventListener('mouseenter', handleMouseEnter)
    document.body.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isCandleActive, isMouseInside, mousePosition.x, mousePosition.y])

  return (
    <div className="container">
      {/* Background Audio */}
      <audio ref={audioRef} loop>
        <source src={fireCracklingAudio} type="audio/mpeg" />
      </audio>

      {/* Darkness overlay with dynamic mask */}
      <div className="darkness-overlay" ref={darknessRef}></div>

      {/* Static candle at bottom left */}
      <div
        className={`static-candle ${isCandleActive ? 'hidden' : ''}`}
        onClick={handleCandleClick}
      >
        <div className="flame">
          <div className="flame-inner"></div>
        </div>
        <div className="candle-body"></div>
        <div className="candle-drip candle-drip-1"></div>
        <div className="candle-drip candle-drip-2"></div>
        <div className="candle-stand">
          <div className="stand-cup"></div>
          <div className="stand-stem"></div>
          <div className="stand-base"></div>
        </div>
      </div>

      {/* Candle light effect */}
      {isCandleActive && isMouseInside && (
        <div
          className="candle-light"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
          }}
        ></div>
      )}

      {/* Candle cursor */}
      {isCandleActive && isMouseInside && (
        <div
          className={`candle-cursor ${isCandleActive ? 'active' : ''}`}
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
          }}
        >
          <div className="flame">
            <div className="flame-inner"></div>
          </div>
          <div className="candle-body"></div>
          <div className="candle-drip candle-drip-1"></div>
          <div className="candle-drip candle-drip-2"></div>
          <div className="candle-stand">
            <div className="stand-cup"></div>
            <div className="stand-stem"></div>
            <div className="stand-base"></div>
          </div>
        </div>
      )}

      <div className="burnt-letter">
        <div className="crinkle crinkle-1"></div>
        <div className="crinkle crinkle-2"></div>
        <div className="burn-hole burn-hole-1"></div>
        <div className="burn-hole burn-hole-2"></div>
        <div className="letter-content">
          <p className="verse">A story with no author,</p>
          <p className="verse">A puzzle with no pieces,</p>
          <p className="verse">A truth that never speaks,</p>
          <p className="verse">Yet waits for you to find it.</p>
        </div>
      </div>
    </div>
  )
}

export default App
