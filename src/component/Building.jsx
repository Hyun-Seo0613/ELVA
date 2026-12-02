import './Building.css'
import { useState, useEffect } from 'react'

const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
  .filter(floor => floor !== 0)

// 추가: 한 층의 높이
const FLOOR_HEIGHT = 40

function Building() {
  const [elevators, setElevators] = useState(
    Array.from({ length: 6 }, (_, index) => ({
      id: index + 1,
      currentFloor: 1
    }))
  )

  const [callFloor, setCallFloor] = useState(null)
  const [assignedElevator, setAssignedElevator] = useState(null)
  const [status, setStatus] = useState('대기중')

  useEffect(() => {
    if (callFloor === null || assignedElevator === null) {
      return
    }

    const interval = setInterval(() => {
      setElevators(prevElevators =>
        prevElevators.map(elevator => {
          if (elevator.id !== assignedElevator) {
            return elevator
          }

          const currentIndex = floors.indexOf(elevator.currentFloor)
          const targetIndex = floors.indexOf(callFloor)

          if (currentIndex === targetIndex) {
            return elevator
          }

          const nextIndex = currentIndex < targetIndex
            ? currentIndex + 1
            : currentIndex - 1

          return {
            ...elevator,
            currentFloor: floors[nextIndex]
          }
        })
      )
    }, 500)

    return () => clearInterval(interval)

  }, [callFloor, assignedElevator])

  // 도착 감지 로직 추가
  useEffect(() => {
    if (callFloor === null || assignedElevator === null) {
      return
    }

    const elevator = elevators.find(
      elevator => elevator.id === assignedElevator
    )

    if(elevator && elevator.currentFloor === callFloor) {
      const timeout = setTimeout(() => {
        setStatus('도착완료')
        setCallFloor(null)
        setAssignedElevator(null)
      }, 500)

      return() => clearTimeout(timeout)
    }

  }, [elevators, callFloor, assignedElevator])

  function getFloorDistance(start, end) {
    return Math.abs(
      floors.indexOf(start) - floors.indexOf(end)
    )
  }

  function callElevator(floor) {
    setCallFloor(floor)
    setStatus('이동중')

    let nearestElevator = elevators[0]
    let minDistance = getFloorDistance(
      nearestElevator.currentFloor, floor
    )

    for (const elevator of elevators) {
      const distance = getFloorDistance(
        elevator.currentFloor, floor
      )

      if (distance < minDistance) {
        minDistance = distance
        nearestElevator = elevator
      }
    }

    setAssignedElevator(nearestElevator.id)
  }

  function moveUp(id) {
    setElevators(prevElevators =>
      prevElevators.map(elevator => {
        if (elevator.id !== id) {
          return elevator
        }

        if (elevator.currentFloor === 20) {
          return elevator
        }

        return {
          ...elevator,
          currentFloor: elevator.currentFloor === -1
            ? 1
            : elevator.currentFloor + 1
        }
      })
    )
  }

  function moveDown(id) {
    setElevators(prevElevators =>
      prevElevators.map(elevator => {
        if (elevator.id !== id) {
          return elevator
        }

        if (elevator.currentFloor === -5) {
          return elevator
        }

        return {
          ...elevator,
          currentFloor: elevator.currentFloor === 1
            ? -1
            : elevator.currentFloor - 1
        }
      })
    )
  }

  return (
    <section className="building">
      <h2>Building Simulator</h2>

      <div className="call-info">
        운행 상태: {status}
      </div>

      <div className="call-info">
        호출 층: {
          callFloor === null
            ? '호출 없음'
            : callFloor < 0
              ? `B${Math.abs(callFloor)}`
              : `${callFloor}F`
        }
      </div>

      <div className="call-info">
        배정 엘리베이터: {
          assignedElevator === null
            ? '배정 없음'
            : `E${assignedElevator}`
        }
      </div>

      <div className="controls">
        {elevators.map(elevator => (
          <div key={elevator.id}>
            <p>E{elevator.id}</p>

            <button onClick={() => moveUp(elevator.id)}>
              ▲ 상승
            </button>

            <button onClick={() => moveDown(elevator.id)}>
              ▼ 하강
            </button>
          </div>
        ))}
      </div>

      <div className="elevator-header">
        <span>FLOOR</span>
        <span>CALL</span>

        {elevators.map(elevator => (
          <span key={elevator.id}>E{elevator.id}</span>
        ))}
      </div>

      <div className="floor-list">
        {floors.map(floor => (
          <div className="floor" key={floor}>
            <span className="floor-number">
              {floor < 0
                ? `B${Math.abs(floor)}`
                : `${floor}F`}
            </span>

            <button
              className="call-button"
              onClick={() => callElevator(floor)}
            >
              호출
            </button>

            {/* 수정: 층별 통로만 생성 */}
            {elevators.map(elevator => (
              <div
                className="elevator-shaft"
                key={elevator.id}
              />
            ))}
          </div>
        ))}

        {/* 추가: 엘리베이터 전용 이동 영역 */}
        <div className="elevator-layer">
          {elevators.map(elevator => (
            <div
              className="elevator-track"
              key={elevator.id}
            >
              <div
                className="elevator-car"
                style={{
                  top: `${floors.indexOf(elevator.currentFloor) * FLOOR_HEIGHT + 4}px`
                }}
              >
                E{elevator.id}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Building