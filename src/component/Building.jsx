import './Building.css'
import { useState } from 'react'

function Building() {
  const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
    .filter(floor => floor !== 0)

  // 수정: 엘리베이터 6대의 상태 관리
  const [elevators, setElevators] = useState(
    Array.from({ length: 6 }, (_, index) => ({
      id: index + 1,
      currentFloor: 1
    }))
  )

  // 수정: 상승 함수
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

  // 수정: 하강 함수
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

      {/* 수정: 엘리베이터별 조작 버튼 */}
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

        {elevators.map(elevator => (
          <span key={elevator.id}>E{elevator.id}</span>
        ))}
      </div>

      <div className="floor-list">
        {floors.map(floor => (
          <div className="floor" key={floor}>
            <span className="floor-number">
              {floor < 0 ? `B${Math.abs(floor)}` : `${floor}F`}
            </span>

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