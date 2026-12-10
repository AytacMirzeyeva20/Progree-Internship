import { useSearchParams } from 'react-router-dom'
import TableView from '../components/TableView'
import { Badge } from '../components/ui'
import { money } from '../utils'
import users from '../data/users.json'

const columns = [
  { key: 'name', label: 'Name', render: (r) => <span className="who"><span className="avatar sm">{r.name[0]}</span>{r.name}</span> },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> },
  { key: 'joined', label: 'Joined' },
  { key: 'orders', label: 'Orders' },
  { key: 'spent', label: 'Spent', render: (r) => money(r.spent) },
]
const filters = [{ key: 'status', label: 'statuses', options: ['Active', 'Inactive', 'Pending'] }, { key: 'role', label: 'roles', options: ['Admin', 'Manager', 'Analyst', 'Support'] }]

export default function Users() {
  const [sp] = useSearchParams()
  const q = sp.get('q') || ''
  return (
    <>
      <div className="head"><div><h1>Users</h1><p className="mu">{users.length} registered accounts</p></div></div>
      <TableView key={q} rows={users} columns={columns} filters={filters} searchKeys={['name', 'email', 'role']} initialQuery={q} placeholder="Search name, email or role…" />
    </>
  )
}
