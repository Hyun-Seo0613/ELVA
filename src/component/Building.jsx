// 버튼을 누를 때마다 한 층씩 올라가거나 내려가도록 구현 
// 20층보다 높이 올라갈 수 없다 
// B5층보다 낮게 내려갈 수 없다
// 0층은 존재하지 않는다.

import './Building.css'
import { useState } from 'react'

function Building() {
  const [currentFloor, setCurrentFloor] = useState(1)
  const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
    .filter(floor => floor !== 0)

  const elevators = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    currentFloor: index === 0? currentFloor : 1

  }))

  // 추가: 상승횟수
  function moveUp() {
    if (currentFloor === 20) {
      return
    }

    if(currentFloor === -1) {
      setCurrentFloor(1)
    }else{
      setCurrentFloor(currentFloor+1)
    }
  }

  //추가: 하강횟수
  function moveDown() {
    if (currentFloor === -5) {
      return
    }

    if(currentFloor === 1) {
      setCurrentFloor(-1)
    }else{
      setCurrentFloor(currentFloor - 1)
    }
  }

  return (
    <section className="building">
      <h2>Building Simulator</h2>

      <div className='controls'>
        <p>현재 위치: {currentFloor < 0 ? `B${Math.abs(currentFloor)}`: `${currentFloor}F`}</p>

        <button onClick={moveUp}>▲ 상승</button>
        <button onClick={moveDown}>▼ 하강</button>

        {/* <button onClick={() => setCurrentFloor(19)}>19층 이동</button>
        <button onClick={() => setCurrentFloor(1)}>1층 이동</button> */}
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