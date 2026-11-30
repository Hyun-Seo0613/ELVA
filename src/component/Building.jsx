import './Building.css'

function Building() {
  const floors = Array.from({ length: 26 }, (_, index) => 20 - index)
    .filter(floor => floor !== 0)

  const elevators = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    currentFloor: 1
  }))

  return (
    <section className="building">
      <h2>Building Simulator</h2>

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