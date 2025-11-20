import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Birthday.css'
import holdingCarImage from './assets/holdingcar.jpeg'
import rageRoomImage from './assets/rageroom.jpeg'
import freakyImage from './assets/freaky.jpeg'

function Birthday() {
  const navigate = useNavigate()

  useEffect(() => {
    // Create confetti
    const createConfetti = () => {
      const colors = ['#ff6b9d', '#ffd93d', '#6bcf7f', '#4d9de0', '#c780e8', '#ff9a76']
      const confettiCount = 100

      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div')
        confetti.className = 'confetti'
        
        // Random position from left or right side
        const fromLeft = Math.random() > 0.5
        confetti.style.left = fromLeft ? Math.random() * 30 + '%' : (70 + Math.random() * 30) + '%'
        confetti.style.top = -Math.random() * 100 + 'px'
        
        // Random color
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)]
        
        // Random size
        const size = Math.random() * 8 + 6
        confetti.style.width = size + 'px'
        confetti.style.height = size + 'px'
        
        // Random shape (some squares, some circles)
        if (Math.random() > 0.5) {
          confetti.style.borderRadius = '50%'
        }
        
        // Random animation duration
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's'
        confetti.style.animationDelay = Math.random() * 2 + 's'
        
        document.body.appendChild(confetti)
      }
    }

    // Create balloons
    const createBalloons = () => {
      const colors = ['#ff6b9d', '#ffd93d', '#6bcf7f', '#4d9de0', '#c780e8', '#ff9a76']
      const balloonCount = 20

      for (let i = 0; i < balloonCount; i++) {
        const balloon = document.createElement('div')
        balloon.className = 'balloon'

        // Add highlight element
        const highlight = document.createElement('div')
        highlight.className = 'balloon-highlight'
        balloon.appendChild(highlight)

        // Random position
        balloon.style.left = Math.random() * 100 + '%'

        // Random color
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)]

        // Random animation duration and delay
        balloon.style.animationDuration = (Math.random() * 5 + 8) + 's'
        balloon.style.animationDelay = Math.random() * 5 + 's'

        // Random sway
        balloon.style.setProperty('--sway', (Math.random() * 200 - 100) + 'px')

        document.body.appendChild(balloon)
      }
    }

    // Create sparkles
    const createSparkles = () => {
      const sparkleCount = 50

      for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div')
        sparkle.className = 'sparkle'
        
        // Random position
        sparkle.style.left = Math.random() * 100 + '%'
        sparkle.style.top = Math.random() * 100 + '%'
        
        // Random animation delay
        sparkle.style.animationDelay = Math.random() * 2 + 's'
        
        document.body.appendChild(sparkle)
      }
    }

    // Initialize animations
    createConfetti()
    createBalloons()
    createSparkles()

    // Recreate confetti periodically for continuous effect
    const confettiInterval = setInterval(() => {
      const oldConfetti = document.querySelectorAll('.confetti')
      oldConfetti.forEach(c => c.remove())
      createConfetti()
    }, 5000)

    // Cleanup
    return () => {
      clearInterval(confettiInterval)
      document.querySelectorAll('.confetti, .balloon, .sparkle').forEach(el => el.remove())
    }
  }, [])

  return (
    <div className="birthday-container">
      <div className="birthday-content">
        <h1 className="birthday-text">Happy Birthday!!</h1>
        <p className="subtitle">🎉 Wishing you a magical day! 🎂</p>
      </div>

      {/* Polaroid Section */}
      <div className="polaroid-section">
        {/* First Photo Row */}
        <div className="photo-row">
          <div className="polaroid">
            <img src={holdingCarImage} alt="Memory" />
          </div>
          <p className="message-text">You are strong and protective</p>
        </div>

        {/* Second Photo Row (Reversed) */}
        <div className="photo-row reverse">
          <div className="polaroid">
            <img src={rageRoomImage} alt="Memory" />
          </div>
          <p className="message-text">Aggressive but caring</p>
        </div>

        {/* Third Photo Row */}
        <div className="photo-row">
          <div className="polaroid">
            <img src={freakyImage} alt="Memory" />
          </div>
          <p className="message-text">Funny and dumb (in a good way xD)</p>
        </div>
      </div>

      {/* Final Message Section */}
      <div className="final-message-section">
        <p className="final-message">
          Your bigger gift is on the way, just a bit delayed. Good things take time… just like how it took me three years to show up after you.
        </p>
        <p className="clue-intro">
          But fret not, for I have bestowed upon thee a clue of great mystery regarding the treasure thou shalt soon receive.
        </p>
        <button className="clue-button" onClick={() => navigate('/letter')}>
          Your Clue
        </button>
      </div>

      {/* Signature */}
      <div className="signature">
        — From Your Most Adorable and Loving Brother
      </div>
    </div>
  )
}

export default Birthday

