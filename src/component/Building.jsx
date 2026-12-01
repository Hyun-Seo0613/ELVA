import './Building.css'
import { useState, useEffect } from 'react'

// 수정: 컴포넌트 외부로 이동
const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
  .filter(floor => floor !== 0)

function Building() {
  const [elevators, setElevators] = useState(
    Array.from({ length: 6 }, (_, index) => ({
      id: index + 1,
      currentFloor: 1
    }))
  )

  const [callFloor, setCallFloor] = useState(null)
  const [assignedElevator, setAssignedElevator] = useState(null)

  // 추가: 엘리베이터 자동 이동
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

  function getFloorDistance(start, end) {
    return Math.abs(
      floors.indexOf(start) - floors.indexOf(end)
    )
  }

  function callElevator(floor) {
    setCallFloor(floor)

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

            {elevators.map(elevator => (
              <div className="elevator-shaft" key={elevator.id}>
                {elevator.currentFloor === floor && (
                  <div className="elevator-car">
                    E{elevator.id}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Building