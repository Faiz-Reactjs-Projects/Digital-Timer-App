// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    timerNotStarted: true,
    timerValue: 25,
    timeRemaining: 25 * 60,
    timerId: null,
  }

  componentWillUnmount() {
    const {timerId} = this.state
    clearInterval(timerId)
  }

  formatTime = seconds => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSecs = secs < 10 ? `0${secs}` : secs
    return `${formattedMinutes}:${formattedSecs}`
  }

  decreaseTime = () => {
    const {timeRemaining, timerId} = this.state

    if (timeRemaining === 0) {
      clearInterval(timerId)
      this.setState(prevState => ({
        timerNotStarted: !prevState.timerNotStarted,
        timeRemaining: prevState.timerValue * 60,
      }))
    } else {
      this.setState(prevState => ({
        timeRemaining: prevState.timeRemaining - 1,
      }))
    }
  }

  startButtonClicked = () => {
    const {timeRemaining, timerId, timerValue} = this.state
    if (timeRemaining === 0) {
      clearInterval(timerId)
      this.setState({timeRemaining: timerValue * 60})
    } else {
      const id = setInterval(this.decreaseTime, 1000)
      this.setState({timerId: id})
    }
    this.setState(prevState => ({
      timerNotStarted: !prevState.timerNotStarted,
    }))
  }

  pauseButtonClicked = () => {
    console.log('pause button clicked')
    const {timerId} = this.state
    clearInterval(timerId)
    this.setState(prevState => ({
      timerNotStarted: !prevState.timerNotStarted,
    }))
  }

  minusButtonClicked = () => {
    this.setState(prevState => ({
      timerValue: prevState.timerValue > 1 ? prevState.timerValue - 1 : 1,
      timeRemaining:
        prevState.timeRemaining > 1 ? (prevState.timerValue - 1) * 60 : 60,
    }))
  }

  plusButtonClicked = () => {
    this.setState(prevState => ({
      timerValue: prevState.timerValue + 1,
      timeRemaining: (prevState.timerValue + 1) * 60,
    }))
  }

  resetButtonClicked = () => {
    const {timerId} = this.state
    clearInterval(timerId)
    this.setState({
      timerNotStarted: true,
      timerValue: 25,
      timeRemaining: 25 * 60,
    })
  }

  render() {
    const {timerNotStarted, timerValue, timeRemaining} = this.state
    const isDisabled = !timerNotStarted

    return (
      <div className="main-container">
        <h1 className="heading">Digital Timer</h1>
        <div className="bottom-section">
          <div className="bottom-left-bg">
            <div className="timer-holder">
              <h1 className="timer-text">{this.formatTime(timeRemaining)}</h1>
              <p className="timer-status">
                {timerNotStarted ? 'Paused' : 'Running'}
              </p>
            </div>
          </div>
          <div className="bottom-right-section">
            <div className="controls">
              {timerNotStarted ? (
                <button
                  type="button"
                  className="useless-btn icon-label"
                  onClick={this.startButtonClicked}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png"
                    className="icon "
                    alt="play icon"
                  />
                  {timerNotStarted ? 'Start' : 'Pause'}
                </button>
              ) : (
                <button
                  type="button"
                  className="useless-btn icon-label"
                  onClick={this.pauseButtonClicked}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                    className="icon"
                    alt="pause icon"
                  />
                  {timerNotStarted ? 'Start' : 'Pause'}
                </button>
              )}

              <button
                type="button"
                className="useless-btn icon-label"
                onClick={this.resetButtonClicked}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  className="icon"
                  alt="reset icon"
                />
                Reset
              </button>
            </div>
            <p className="timer-heading">Set Timer limit</p>
            <div className="timing-control">
              <button
                type="button"
                onClick={this.minusButtonClicked}
                className="reduce-timer-value useless-btn"
                disabled={isDisabled}
              >
                -
              </button>
              <p className="timer-value">{timerValue}</p>
              <button
                type="button"
                onClick={this.plusButtonClicked}
                className="increase-timer-value useless-btn"
                disabled={isDisabled}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
