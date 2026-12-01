import { schedule } from '../content.js'

export default function Schedule() {
  return (
    <section id="schedule" className="section" aria-labelledby="schedule-heading">
      <div className="container">
        <p className="overline">Schedule</p>
        <h2 id="schedule-heading">When and where we meet</h2>
        <dl className="schedule-list">
          <div className="schedule-row">
            <dt>Day</dt>
            <dd>{schedule.day}</dd>
          </div>
          <div className="schedule-row">
            <dt>Time</dt>
            <dd>{schedule.time}</dd>
          </div>
          <div className="schedule-row">
            <dt>Venue</dt>
            <dd>{schedule.venue}</dd>
          </div>
          <div className="schedule-row">
            <dt>Notes</dt>
            <dd>{schedule.notes}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
