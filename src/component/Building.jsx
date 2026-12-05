import './Building.css'
import { useState, useEffect } from 'react'

const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
  .filter(floor => floor !== 0)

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

  // 자동 이동 로직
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

  // 추가: 배정된 엘리베이터의 현재 층 가져오기
  const assignedCurrentFloor = elevators.find(
    elevator => elevator.id === assignedElevator
  )?.currentFloor

  // 수정: 도착 감지 로직 안정화
  useEffect(() => {
    if (callFloor === null || assignedElevator === null) {
      return
    }

    // 수정: 현재 층과 호출 층 비교
    if (assignedCurrentFloor === callFloor) {
      const timeout = setTimeout(() => {
        setStatus('도착완료')
        setCallFloor(null)
        setAssignedElevator(null)
      }, 500)

      return () => clearTimeout(timeout)
    }

  }, [assignedCurrentFloor, callFloor, assignedElevator])
  // 수정: 의존성 배열 변경

  // 층 사이의 거리 계산
  function getFloorDistance(start, end) {
    return Math.abs(
      floors.indexOf(start) - floors.indexOf(end)
    )
  }

  // 가장 가까운 엘리베이터 배정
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

  // 수동 상승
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

  // 수동 하강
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

            {elevators.map(elevator => (
              <div
                className="elevator-shaft"
                key={elevator.id}
              />
            ))}
          </div>
        ))}

        {/* 엘리베이터 전용 이동 영역 */}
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