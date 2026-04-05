import { ROLES } from '../../data/dummyData'
import './Header.css'

export default function Header({ role, onRoleChange }) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <h1 className="app-header__title">Finance Dashboard</h1>
          <p className="app-header__subtitle">Financial overview &amp; transactions</p>
        </div>
        <div className="app-header__role">
          <label htmlFor="role-select" className="app-header__role-label">
            Role
          </label>
          <select
            id="role-select"
            className="app-header__select"
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            <option value={ROLES.VIEWER}>Viewer</option>
            <option value={ROLES.ADMIN}>Admin</option>
          </select>
        </div>
      </div>
    </header>
  )
}
